// scripts/convertShopifyCSV.js
// Updated to handle variants and 3-level category structure
// Run with: node scripts/convertShopifyCSV.js

const fs = require('fs');
const csv = require('csv-parser');

// Load category mapping
const categoryMapping = require('./categoryMapping.js');

const products = [];
const unmappedProducts = [];
let currentProduct = null;
let productId = 1;

console.log('🚀 Starting Shopify CSV conversion...\n');

// Get category info from mapping
function getCategoryInfo(handle) {
  if (categoryMapping[handle]) {
    return categoryMapping[handle];
  }
  
  // Product not mapped - add to unmapped list
  return null;
}

fs.createReadStream('shopify-products.csv')
  .pipe(csv())
  .on('data', (row) => {
    // Main product row (has Title)
    if (row.Title && row.Title.trim()) {
      // Save previous product if exists
      if (currentProduct) {
        products.push(currentProduct);
        productId++;
      }

      // Get category structure from mapping
      const categoryInfo = getCategoryInfo(row.Handle);
      
      if (!categoryInfo) {
        unmappedProducts.push({
          handle: row.Handle,
          title: row.Title
        });
      }

      const { line, category, subcategory } = categoryInfo || {
        line: 'Uncategorized',
        category: '',
        subcategory: 'Other'
      };

      // Process HTML description
      const bodyHTML = row['Body (HTML)'] || '';
      
      const descriptionHTML = bodyHTML
        .replace(/â€"/g, '—')
        .replace(/â€˜/g, "'")
        .replace(/â€™/g, "'")
        .replace(/Â /g, ' ')
        .replace(/ðŸÂ /g, '🌴')
        .trim();
      
      const cleanText = bodyHTML
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<p>/gi, '')
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<[^>]*>/g, '')
        .replace(/â€"/g, '—')
        .replace(/â€˜/g, "'")
        .replace(/â€™/g, "'")
        .replace(/Â /g, ' ')
        .replace(/ðŸÂ /g, '🌴')
        .replace(/\n\s*\n\s*\n/g, '\n\n')
        .trim();
      
      const paragraphs = cleanText.split('\n\n').filter(p => p.trim());
      const description = paragraphs[0] || cleanText.substring(0, 200);
      
      let ingredients = '';
      const ingredientsMatch = cleanText.match(/Ingredients[:\s]*(.*?)(?:\n|$)/is);
      if (ingredientsMatch) {
        ingredients = ingredientsMatch[1].trim();
      }

      // Check if product has variants (Option1 Name exists and is not just "Title")
      const hasVariants = row['Option1 Name'] && row['Option1 Name'] !== 'Title';

      // Create new product
      currentProduct = {
        id: productId,
        handle: row.Handle,
        name: row.Title,
        price: parseFloat(row['Variant Price']) || 0,
        
        // 3-level category structure
        line: categoryInfo.line,
        category: categoryInfo.category,
        subcategory: categoryInfo.subcategory,
        
        description: descriptionHTML,
        // descriptionHTML: descriptionHTML,
        fullDescription: bodyHTML,
        ingredients: ingredients,
        brand: row.Vendor || 'Botanika',
        
        image: row['Image Src'] || '',
        images: row['Image Src'] ? [row['Image Src']] : [],
        
        inStock: parseInt(row['Variant Inventory Qty']) > 0,
        quantity: parseInt(row['Variant Inventory Qty']) || 0,
        
        // Variant support
        variants: hasVariants ? [{
          id: `${productId}-1`,
          name: row['Option1 Value'] || 'Default',
          optionName: row['Option1 Name'] || '',
          price: parseFloat(row['Variant Price']) || 0,
          sku: row['Variant SKU'] || '',
          quantity: parseInt(row['Variant Inventory Qty']) || 0,
          inStock: parseInt(row['Variant Inventory Qty']) > 0,
        }] : [],
        
        isNew: false,
        onSale: false,
        sku: row['Variant SKU'] || '',
        tags: row.Tags ? row.Tags.split(',').map(t => t.trim()) : [],
      };

      console.log(`✓ Processing: ${row.Title} [${line}${category ? ' > ' + category : ''}${subcategory ? ' > ' + subcategory : ''}]`);
    } 
    // Variant row (has Option1 Value but no Title)
    else if (row['Option1 Value'] && row['Option1 Value'].trim() && currentProduct) {
      const variantId = `${currentProduct.id}-${currentProduct.variants.length + 1}`;
      currentProduct.variants.push({
        id: variantId,
        name: row['Option1 Value'],
        optionName: row['Option1 Name'] || '',
        price: parseFloat(row['Variant Price']) || currentProduct.price,
        sku: row['Variant SKU'] || '',
        quantity: parseInt(row['Variant Inventory Qty']) || 0,
        inStock: parseInt(row['Variant Inventory Qty']) > 0,
      });
      console.log(`  ↳ Added variant: ${row['Option1 Value']}`);
    }
    // Additional image row
    else if (row['Image Src'] && row['Image Src'].trim() && currentProduct) {
      currentProduct.images.push(row['Image Src']);
      console.log(`  ↳ Added image ${currentProduct.images.length}`);
    }
  })
  .on('end', () => {
    if (currentProduct) {
      products.push(currentProduct);
    }

    const output = `// Auto-generated from Shopify CSV
// Generated on: ${new Date().toLocaleString()}
// Total products: ${products.length}

export const products = ${JSON.stringify(products, null, 2)};

// Helper functions
export const getProductById = (id) => products.find(p => p.id === id);
export const getProductByHandle = (handle) => products.find(p => p.handle === handle);

// Filter by line (top level)
export const getProductsByLine = (line) => products.filter(p => p.line === line);

// Filter by category (middle level)
export const getProductsByCategory = (line, category) => 
  products.filter(p => p.line === line && p.category === category);

// Filter by subcategory (bottom level)
export const getProductsBySubcategory = (line, category, subcategory) => 
  products.filter(p => 
    p.line === line && 
    (!category || p.category === category) && 
    p.subcategory === subcategory
  );

// Get all subcategories for a line/category
export const getSubcategories = (line, category = null) => {
  const filtered = category 
    ? products.filter(p => p.line === line && p.category === category)
    : products.filter(p => p.line === line);
  
  return [...new Set(filtered.map(p => p.subcategory))].filter(Boolean);
};

// Get navigation structure
export const getNavStructure = () => {
  const structure = {};
  
  products.forEach(product => {
    if (!structure[product.line]) {
      structure[product.line] = {};
    }
    
    if (product.category) {
      if (!structure[product.line][product.category]) {
        structure[product.line][product.category] = new Set();
      }
      structure[product.line][product.category].add(product.subcategory);
    } else {
      if (!structure[product.line]['_direct']) {
        structure[product.line]['_direct'] = new Set();
      }
      structure[product.line]['_direct'].add(product.subcategory);
    }
  });
  
  // Convert Sets to Arrays
  Object.keys(structure).forEach(line => {
    Object.keys(structure[line]).forEach(cat => {
      structure[line][cat] = Array.from(structure[line][cat]);
    });
  });
  
  return structure;
};

export const getInStockProducts = () => products.filter(p => p.inStock);
export const getNewProducts = () => products.filter(p => p.isNew);
export const getSaleProducts = () => products.filter(p => p.onSale);
`;

    if (!fs.existsSync('src/data')) {
      fs.mkdirSync('src/data', { recursive: true });
    }

    fs.writeFileSync('src/data/products.js', output);
    
    console.log('\n✅ Conversion complete!');
    console.log(`📦 Converted ${products.length} products`);
    console.log('📁 Output file: src/data/products.js');
    console.log('\n📊 Category breakdown:');
    
    const lineCount = {};
    products.forEach(p => {
      const key = `${p.line}${p.category ? ' > ' + p.category : ''}${p.subcategory ? ' > ' + p.subcategory : ''}`;
      lineCount[key] = (lineCount[key] || 0) + 1;
    });
    
    Object.entries(lineCount).sort().forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} products`);
    });

    // Show unmapped products
    if (unmappedProducts.length > 0) {
      console.log('\n⚠️  Unmapped products (need to add to categoryMapping.js):');
      unmappedProducts.forEach(p => {
        console.log(`   '${p.handle}': { line: '?', category: '', subcategory: '?' },  // ${p.title}`);
      });
      console.log('\n💡 Copy these to scripts/categoryMapping.js and fill in the categories');
    }

    console.log('\n🎉 Ready to use in your app!');
  })
  .on('error', (error) => {
    console.error('❌ Error reading CSV:', error.message);
    console.log('\n💡 Make sure:');
    console.log('   1. File is named "shopify-products.csv"');
    console.log('   2. File is in the project root folder');
    console.log('   3. You ran: npm install csv-parser');
  });
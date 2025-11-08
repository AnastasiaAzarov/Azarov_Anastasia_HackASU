let customMenu = null;
let floatingButton = null;
let selectedText = '';
let selectionRange = null;

function createFloatingButton() {
  const button = document.createElement('div');
  button.id = 'selection-action-button';
  button.className = 'selection-action-button';
  button.innerHTML = '⚡';
  button.title = 'Click to see available actions';
  
  button.addEventListener('mouseup', (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Button clicked - showing menu');
    const rect = button.getBoundingClientRect();
    showMenu(rect.left, rect.bottom + 5);
  });  
  button.addEventListener('mousedown', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  
  document.body.appendChild(button);
  return button;
}

function createMenu() {
  const menu = document.createElement('div');
  menu.id = 'selection-menu';
  menu.className = 'selection-menu';
  
const menuItems = [
    { id: 'wikipedia', text: 'Wikipedia', action: handleWikipedia },
    { id: 'dictionary', text: 'Dictionary', action: handleDictionary },
    { id: 'thesaurus', text: 'Thesaurus', action: handleThesaurus },
    { id: 'urbanDictionary', text: 'Urban Dictionary', action: handleUrbanDictionary },
    { id: 'youtube', text: 'Video Explainer', action: handleYouTubeSearch }, 
    { id: 'grocery', text: 'Find in Stores', action: handleGrocerySearch },
    { id: 'search', text: 'Search Google', action: handleGoogleSearch },
    { id: 'translate', text: 'Translate', action: handleTranslate }
];

  if (isEquation(selectedText)) {
    menuItems.unshift({ id: 'calculator', text: 'Calculate', action: handleCalculator });
  }
  
  menuItems.forEach(item => {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.textContent = item.text;
    
    menuItem.addEventListener('mousedown', (e) => {
      e.preventDefault(); 
    });
    
    menuItem.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      item.action();
      hideAll();
    });
    
    menu.appendChild(menuItem);
  });
  
  document.body.appendChild(menu);
  return menu;
}

function showFloatingButton() {
  const selection = window.getSelection();
  if (!selection.rangeCount) return;
  
  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  
  if (!floatingButton) {
    floatingButton = createFloatingButton();
  }
  
  // Position button at the end of selection
  floatingButton.style.left = (rect.right + window.scrollX + 5) + 'px';
  floatingButton.style.top = (rect.top + window.scrollY) + 'px';
  floatingButton.style.display = 'flex';
}

function showMenu(x, y) {
  console.log('showMenu called at:', x, y);
  
  if (!customMenu) {
    console.log('Creating new menu');
    customMenu = createMenu();
  }
  
  customMenu.style.left = x + 'px';
  customMenu.style.top = y + 'px';
  customMenu.style.display = 'block';
  
  console.log('Menu display set to block');
  console.log('Menu element:', customMenu);
  
  // Adjust position if menu goes off screen
  const rect = customMenu.getBoundingClientRect();
  if (rect.right > window.innerWidth) {
    customMenu.style.left = (x - rect.width) + 'px';
  }
  if (rect.bottom > window.innerHeight) {
    customMenu.style.top = (y - rect.height) + 'px';
  }
}

function hideButton() {
  if (floatingButton) {
    floatingButton.style.display = 'none';
  }
}

function hideMenu() {
  if (customMenu) {
    customMenu.style.display = 'none';
  }
}

function hideAll() {
  hideButton();
  hideMenu();
}

async function handleWikipedia() {
  console.log('Function: Wikipedia Search');
  if (!selectedText) {
    showNotification('No text selected');
    return;
  }
  
  showNotification('Searching Wikipedia...');
  
  try {
    // Use Wikipedia API to search
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(selectedText)}&limit=1&format=json&origin=*`;
    const response = await fetch(searchUrl);
    const data = await response.json();
    
    if (data[3] && data[3][0]) {
      // Open the first result
      window.open(data[3][0], '_blank');
      showNotification('✓ Wikipedia article opened');
    } else {
      showNotification('No Wikipedia article found');
    }
  } catch (error) {
    console.error('Wikipedia error:', error);
    showNotification('Wikipedia search failed');
  }
}

function handleUrbanDictionary() {
  const url = `https://www.urbandictionary.com/define.php?term=${selectedText}`;
  window.open(url, '_blank');
  hideMenu();
}

function handleGrocerySearch() {
  console.log('Function: Direct Store Search');
  if (!selectedText) {
    showNotification('No products selected');
    return;
  }
  
  showNotification(`Searching for "${selectedText}"...`);
  
  createGrocerySearchUI(selectedText);
  hideMenu();
}

function isEquation(text) {
  const cleanText = text.replace(/\s+/g, '');
  const equationRegex = /^(\s*[\d.()]+\s*[-+*/]\s*[\d.()]+\s*)+$/;
  const hasOperator = /[+\-*/]/.test(cleanText);
  return cleanText.length > 0 && hasOperator;
}

function handleCalculator() {
  console.log('Action: Calculator - Opening Google Search...');
  const encodedQuery = encodeURIComponent(selectedText.replace(/x/g, '*'));
  const url = `https://www.google.com/search?q=${encodedQuery}`;
  
  window.open(url, '_blank');
  hideMenu();
}

function handleGoogleSearch() {
  console.log('Function: Google Search');
  if (selectedText) {
    window.open(`https://www.google.com/search?q=${encodeURIComponent(selectedText)}`, '_blank');
  }
}

function handleDictionary() {
  const url = `https://www.dictionary.com/browse/${selectedText}`;
  window.open(url, '_blank');
  hideMenu();
}

function handleThesaurus() {
  console.log('Function: Thesaurus');
  if (selectedText) {
    const url = `https://www.thesaurus.com/browse/${encodeURIComponent(selectedText)}`;
    window.open(url, '_blank');
    hideMenu();
    showNotification(`✍️ Searching Thesaurus for "${selectedText}"...`);
  }
}

function handleYouTubeSearch() {
  console.log('Function: YouTube Explainer Search');
  if (selectedText) {
    const query = `${selectedText} explanation tutorial`; 
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
    hideMenu();
    showNotification(`▶️ Searching YouTube for "${selectedText}"...`);
  }
}

function handleCopy() {
  console.log('Function: Copy to Clipboard');
  if (selectedText) {
    navigator.clipboard.writeText(selectedText).then(() => {
      showNotification('✓ Copied to clipboard!');
    });
  }
}

function handleTranslate() {
  console.log('Function: Translate');
  if (selectedText) {
    window.open(`https://translate.google.com/?text=${encodeURIComponent(selectedText)}`, '_blank');
  }
}

async function createGrocerySearchUI(products) {
  const searchWindow = window.open('', '_blank', 'width=900,height=700');  
  const chains = [
    { name: "Fry's Food", url: 'https://www.frysfood.com/search?query=' },
    { name: 'Walmart', url: 'https://www.walmart.com/search?q=' },
    { name: 'Dollar Tree', url: 'https://www.dollartree.com/search/go?w=' },
    { name: 'Albertsons', url: 'https://www.albertsons.com/shop/search-results.html?q=' },
    { name: 'Safeway', url: 'https://www.safeway.com/shop/search-results.html?q=' },
    { name: 'Whole Foods', url: 'https://www.wholefoodsmarket.com/search?text=' },
    { name: 'Bashas', url: 'https://www.bashas.com/search?query=' }
  ];

  const retailerLinksHTML = chains.map(chain => `
    <div class="store">
      <div class="store-name">${chain.name}</div>
      <a href="${chain.url}${encodeURIComponent(products)}" target="_blank" class="store-link">
        🔍 Search for "${products}" at ${chain.name} →
      </a>
    </div>
  `).join('');

  const groceryHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Grocery Store Finder</title>
  <style>
    /* Retain original styles but simplify header and content for direct links */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; padding: 20px; }
    .container { max-width: 800px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; }
    h1 { font-size: 24px; margin-bottom: 10px; }
    .location { opacity: 0.9; font-size: 14px; }
    .products { background: #f8f9fa; padding: 15px 30px; border-bottom: 1px solid #e0e0e0; }
    .products-label { font-size: 12px; color: #666; margin-bottom: 5px; }
    .products-list { font-size: 14px; color: #333; }
    .content { padding: 30px; }
    .store { background: white; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-bottom: 15px; }
    .store-name { font-size: 18px; font-weight: 600; color: #333; margin-bottom: 8px; }
    .store-link { display: inline-block; margin-top: 10px; color: #667eea; text-decoration: none; font-size: 14px; }
    .store-link:hover { text-decoration: underline; }
    .instruction { font-size: 14px; color: #333; margin-bottom: 20px; padding: 10px; background: #fffde7; border: 1px solid #ffecb3; border-radius: 6px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🛒 Grocery Retailer Search</h1>
      <div class="location">Click a link below to search for your product on the retailer's website.</div>
    </div>
    <div class="products">
      <div class="products-label">Searching for:</div>
      <div class="products-list">${products}</div>
    </div>
    <div class="content">
      <div class="instruction">
        The search will open a new tab/window for the selected store's website with your item.
      </div>
      <div id="results">
        ${retailerLinksHTML}
      </div>
    </div>
  </div>
</body>
</html>
  `;
  
  searchWindow.document.write(groceryHTML);
  searchWindow.document.close();
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'selection-notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

document.addEventListener('mouseup', (e) => {
  setTimeout(() => {
    const selection = window.getSelection();
    selectedText = selection.toString().trim();
    
    if (selectedText.length > 0) {
      selectionRange = selection.getRangeAt(0).cloneRange();
      showFloatingButton();
      hideMenu(); 
    } else {
      hideAll();
    }
  }, 10);
});

document.addEventListener('selectionchange', () => {
  setTimeout(() => {
    const selection = window.getSelection();
    selectedText = selection.toString().trim();
    
    if (selectedText.length > 0) {
      selectionRange = selection.getRangeAt(0).cloneRange();
      showFloatingButton();
    } else {
      hideAll();
    }
  }, 10);
});

document.addEventListener('mousedown', (e) => {
  if (floatingButton && !floatingButton.contains(e.target) &&
      customMenu && !customMenu.contains(e.target)) {
    if (!floatingButton.contains(e.target) && !customMenu.contains(e.target)) {
      setTimeout(() => {
        const selection = window.getSelection();
        if (!selection.toString().trim()) {
          hideAll();
        }
      }, 10);
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideAll();
  }
});

document.addEventListener('scroll', () => {
  hideAll();
});

console.log('Selection Actions extension loaded');

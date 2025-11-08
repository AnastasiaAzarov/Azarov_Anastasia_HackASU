
INSTALLATION                                                          
1. Download all files to a folder
2. Open Chrome → chrome://extensions/
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select your folder
6. Done! Extension active

HOW TO USE                                                            
1. Select/highlight any text on a webpage
2. Purple ⚡ button appears next to selection
3. Click the button (selection stays highlighted!)
4. Choose action from menu
5. Feature executes in new window/tab

Features

- **One-Click Access** - Select any text on a webpage and click the floating button to see available actions
- **Wikipedia Search** - Find relevant Wikipedia articles instantly
- **Dictionary Lookup** - Get word definitions from Dictionary.com
- **Thesaurus** - Find synonyms and related words
- **Urban Dictionary** - Look up slang and informal terms
- **Calculator** - Automatically detects equations and opens Google's calculator
- **Video Explainer** - Search YouTube for tutorials and explanations
- **Find in Stores** - Search for products across multiple grocery retailers
- **Google Search** - Quick Google search for selected text
- **Translation** - Translate text using Google Translate

## Usage

1. **Select Text** - Highlight any text on a webpage
2. **Click the Lightning Bolt Button** - A floating lightning bolt button will appear next to your selection
3. **Choose an Action** - Click the button to see the menu and select your desired action
4. **Quick Access** - The appropriate tool will open in a new tab with your selected text

### Special Features

#### Calculator Mode
The calculator option automatically appears when you select text that looks like a mathematical equation. It supports:
- Basic arithmetic (`+`, `-`, `*`, `/`)
- Parentheses for order of operations
- Decimal numbers

Example: Select `(5 + 3) * 2` and the calculator option will appear.

#### Grocery Store Finder
When using "Find in Stores", you'll get a dedicated search page with direct links to:
- Fry's Food
- Walmart
- Dollar Tree
- Albertsons
- Safeway
- Whole Foods
- Bashas'

## Project Structure

```
educational-searching-assistant/
│
├── manifest.json       # Extension configuration
├── content.js          # Main functionality and event handlers
├── styles.css          # Styling for UI elements
├── popup.html          # Extension popup interface
└── README.md          # This file
```

## Technical Details
- **Manifest Version**: 3
- **Permissions**: 
  - `activeTab` - Access to the current tab
  - `storage` - Store extension data
- **Content Scripts**: Injected into all pages (`<all_urls>`)
- **API Integration**: Wikipedia API for article searches

## Keyboard Shortcuts
- **ESC** - Close the menu and hide the floating button
- The extension also automatically hides when you:
  - Scroll the page
  - Click outside the menu or button
  - Make a new text selection

## Development
### Key Functions
- `showFloatingButton()` - Displays the lightning bolt button near selected text
- `createMenu()` - Generates the action menu dynamically
- `isEquation()` - Detects if selected text is a mathematical equation
- `createGrocerySearchUI()` - Opens a new window with grocery store links

### Event Listeners
The extension listens for:
- `mouseup` - Detects text selection
- `selectionchange` - Updates on selection changes
- `mousedown` - Handles clicks outside the menu
- `keydown` - ESC key to close menu
- `scroll` - Hides UI when scrolling

## Contributing
Contributions, issues, and feature requests are welcome! This project was created for the ASU Hackathon.

## License
This project was created for educational purposes as part of the ASU Hackathon.

## About
Created for the ASU Hackathon to help students and learners quickly access educational resources while browsing the web.
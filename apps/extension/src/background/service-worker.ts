chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "save-to-watermelon",
    title: "Save to Watermelon",
    contexts: ["page", "link"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "save-to-watermelon") {
    const url = info.linkUrl || info.pageUrl;
    if (tab?.id && url) {
      chrome.tabs.sendMessage(
        tab.id,
        { type: "EXTRACT_METADATA" },
        (metadata) => {
          // Send to popup for saving
          chrome.storage.local.set({
            pendingLink: {
              url,
              ...metadata,
            },
          });
        },
      );
    }
  }
});

// Route messages between content script and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_CURRENT_TAB_METADATA") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.id) {
        chrome.tabs.sendMessage(
          tab.id,
          { type: "EXTRACT_METADATA" },
          (response) => {
            sendResponse(response);
          },
        );
      }
    });
    return true;
  }
});

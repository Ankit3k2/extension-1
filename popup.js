import { getActiveTabURL } from "./utils";


const addNewBookmark = (bookmarkElement,bookmark) => {
    const bookmarkTitleElement = document.createElement("div")
    const newBookmarkElement = document.createElement("div")

    bookmarkTitleElement.textContent = bookmark.desc
    bookmarkTitleElement.className = "bookmark-title"
    newBookmarkElement.id = "bookmark"+bookmark.time 
    newBookmarkElement.className = "bookmark"
    newBookmarkElement.setAttribute("timestamp",bookmark.time)

    newBookmarkElement.appendChild(bookmarkElement)
    bookmarkElement.appendChild(newBookmarkElement)
};

const viewBookmarks = (currentBookmarks=[]) => {
    const bookmarkElement = document.getElementById("bookmarks")
    bookmarkElement.innerHTML = ""

    if(currentBookmarks.length>0){
        for(let i = 0 ; i<currentBookmarks.length ; i++){
            const bookmark = currentBookmarks[i]
            addNewBookmark(bookmarkElement,bookmark)
        }
    }else{
        bookmarkElement.innerHTML = "---NO BOOKMARKS TO SHOW---"
    }
};

const onPlay = e => {};

const onDelete = e => {};

const setBookmarkAttributes =  () => {};

document.addEventListener("DOMContentLoaded", async() => {
    const activeTab = await getActiveTabURL()
    const queryParameters = activeTab.url.split("?")[1]
    const urlParameters = new URLSearchParams(queryParameters)
    const currentVideo = urlParameters.get("v")

    if(activeTab.url.includes("youtube.com/watch") && currentVideo){
        chrome.storage.sync.get([currentVideo],(data)=>{

            const currentVideoBookmarks = data[currentVideo]?JSON.parse(data[currentVideo]):[]

            viewBookmarks(currentVideoBookmarks)
        })
    }else{
       const container = document.getElementsByClassName("container")[0]
       container.innerHTML = '<div class ="title">THIS IS NOT A YOUTUBE VIDEO PAGE </div> '
    }
});

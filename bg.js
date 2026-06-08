chrome.tabs.onUpdated.addListener((tabId,tab)=>{
    let queryParameters,urlParameters
    if(tab.url && tab.url.includes("youtube.com/watch")){
        queryParameters = tab.url.split("?")[1]
        urlParameters = new URLSearchParams(queryParameters)
        console.log(urlParameters)
        chrome.tabs.sendMessage(tabId,{
        type:"NEW",
        videoId:urlParameters.get("v")
    })
    }
    
})
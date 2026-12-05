## How it works
1. My page posts or sends a question to my proxy-key that is on Render through POST and/or /chat
2. My proxy-key holds my API key that is in ask gemini and hides the API key in that server
3. proxy-key will only send back the answer it is asked, nothing else. through the render site/proxy-key it shows the answer.

## Where the key is
The key is not shown on the site: I checked through network and headers in the console. the API key isn't shown, instead the proxy-key link is shown but is only given access to the live site in this repo and my github account. 
The key is instead in a Render variable in the proxy-key website(GEMINI_API_KEY)
The API key isn't anywhere to be found, not in repo, page or the browser/console.
## Links
- Live site: https://loganlm051.github.io/ask-the-truck/
- proxy-key: https://proxy-key-6tkd.onrender.com/
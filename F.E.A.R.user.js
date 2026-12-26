//  ███████╗███████╗    █████╗    ██████╗
//  ██╔════╝██╔════╝   ██╔══██╗   ██╔══██╗
//  █████╗  █████╗     ███████║   ██████╔╝
//  ██╔══╝  ██╔══╝     ██╔══██║   ██╔══██╗
//  ██║██╗  ███████╗██╗██║  ██║██╗██║  ██║
//  ╚═╝╚═╝  ╚══════╝╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝
// Forcefully Eliminating Advertising Redirects
// by iWoozy_Real - OPEN SOURCE - V3.6.1
// Discord Server : https://trw.lat/ds
// "Un tabaco no hace que un sapo se vuelva un capo y un revólver no hace que un muchacho se haga un macho" - Canserbero

// ==UserScript==
// @name         F.E.A.R. V3.6.1
// @namespace    A.J Yates

// @version      V3.6.1
// @description  one of the BEST bypass userscripts!

// @author       A.J Yates (ajyats on discord)

// @license      MIT
// @run-at       document-start
//
// @match        *://linkvertise.com/*
//
// @match        *://links.lootlabs.gg/*
//
// @match        *://cuty.io/*
// @match        *://www.cuty.io/*
// @match        *://cety.app/*
// @match        *://cuttty.com/*
//
// @match        *://work.ink/*

// @match        *://lockr.so/*
// @match        *://lockr.net/*
// @match        *://lockr.to/*

// @match        *://link-unlock.com/*
// @match        *://trw.lat/cdn-cgi/trace

// @exclude      *://tria.ge/*
// @exclude      *://*.google.*/*

// @exclude      *://work.ink/token/*

// @grant        unsafeWindow
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest

// @downloadURL  https://cdn.trw.lat/rgc/cdn/F.E.A.R.user.js
// @updateURL    https://cdn.trw.lat/rgc/cdn/F.E.A.R.user.js
// @homepageURL  https://trw.lat
// @supportURL   https://trw.lat/ds
// ==/UserScript==

const CONFIG = {
  wait: 5, // normal wait, in seconds, before requesting the bypass
  interval: 500, // how often to check the result when the page is slow (raise to 1000 or 2000)

  SecureMode: true, // raises the wait to reduce detections
  Patch_UI_Detections: false, // true hides the work.ink client-side bypass UI
  // work.ink checks whether the UI exists. It now lives in a closed shadow root, so it is harder to see.
  // If that is not enough, set this to true and the UI is not shown in detectable areas.

  REFParamtr: "FEAR_IDENTIFIER",
  verbose_Api: true,



  RUN_IN_VMS: false, // It is not designed for complex virtual machines
  // such as the one used by Red-Square LootLabs; however
  // it does manage to bypass some simple... less robust sandboxes. 
  // It should be noted that this option allows F.E.A.R. to run within all sandboxes/VMs, which may potentially make it more detectable.

  // The userscript requests the payload from your browser. That avoids the LootLabs and work.ink IP check.
  LootLabs: true,
  WorkInk: true,

  // DO NOT CHANGE
  UVersion: "V3.6.1",
  CS_Workink_HST: "https://work-direct.ink"
};

function vmRunner(){
    // We're working on a Universal Bypass for VMs - MoonBrick (1529681311848075288) is the one who is going to do that
    const ok = true
}

if (!CONFIG.RUN_IN_VMS) {
  if (window.self !== window.top) {
    return;
  }

}else{
    vmRunner()
}



// Client-Side Bypasses

if (CONFIG.WorkInk && location.hostname=="work.ink"){
    // work.ink
    const gmXhr=typeof GM!=="undefined"&&GM.xmlHttpRequest?GM.xmlHttpRequest.bind(GM):typeof GM_xmlhttpRequest!=="undefined"?GM_xmlhttpRequest:null,CONFIG={UVersion:"v2.1.2-Direct",CS_Workink_HST:"http://127.0.0.1:2000"},NATIVE_WEBSOCKET=unsafeWindow.WebSocket,TURNSTILE_SITEKEY="0x4AAAAAAAJoXhmMXwq7jgK9",FCHAIN_POPUP_WAIT_MS=0x2710,MODAL_CSS={overlay:"position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:999999;font-family:\"Roboto Mono\",monospace;padding:20px",box:"background:#1a1a1a;border:1px solid #3a3a3a;border-radius:12px;padding:30px;max-width:500px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.8)",title:"color:#fff;margin:0 0 10px;font-size:1.3em;letter-spacing:1px",desc:"color:#aaa;margin:0 0 20px;font-size:0.95em;line-height:1.6",input:"width:100%;padding:12px;background:#0c0c0c;border:1px solid #2a2a2a;border-radius:6px;color:#fff;font-family:\"Roboto Mono\",monospace;font-size:0.95em;box-sizing:border-box;margin-bottom:15px",primaryBtn:"width:100%;padding:12px 24px;background:linear-gradient(180deg,#0077dd 0%,#0055aa 100%);border:none;border-radius:6px;color:#fff;font-family:\"Roboto Mono\",monospace;font-weight:600;font-size:0.9em;letter-spacing:1px;cursor:pointer"},OVERLAY_CSS=["@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;600&display=swap')","#fear-overlay{position:fixed;top:0;left:0;width:100vw;height:100vh;background:linear-gradient(180deg,#000 0%,#0a0a0a 100%);color:#fff;font-family:\"Roboto Mono\",\"Consolas\",monospace;display:flex;flex-direction:column;align-items:center;z-index:999999;overflow-x:hidden;overflow-y:auto;pointer-events:auto}","#fear-content{display:flex;flex-direction:column;align-items:center;width:100%;max-width:860px;min-height:100%;padding:20px 20px 96px;margin:0 auto;box-sizing:border-box}","#fear-header{text-align:center;margin-bottom:14px;flex:0 0 auto}","#fear-title{font-size:clamp(1.8rem,5vw,2.8rem);margin:0;letter-spacing:clamp(2px,1vw,8px);color:#0066cc;font-weight:600}","#fear-subtitle{margin:6px 0 0;opacity:.65;letter-spacing:2px;color:#aaa;font-size:.9rem}","#fear-console{width:min(760px,100%);height:min(420px,54vh);min-height:260px;flex:0 0 auto;background:#0c0c0c;border:1px solid #1a1a1a;border-radius:12px;display:flex;flex-direction:column;overflow:hidden;margin:0 auto 16px}","#fear-console.minimized{height:42px;min-height:42px}","#fear-console.minimized #fear-console-body,#fear-console.minimized #fear-console-input-line{display:none}","#fear-console-header{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#141414;border-bottom:1px solid #252525;min-height:42px;flex:0 0 auto}",".fear-console-btn{background:transparent;border:1px solid #333;color:#ccc;border-radius:6px;width:28px;height:24px;cursor:pointer;line-height:1}","#fear-console-body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px 16px;font-size:13px;line-height:1.65}",".fear-console-line{margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}",".fear-console-time{color:#5a5a5a;font-size:11px;min-width:72px;flex:0 0 auto}",".fear-console-prefix{color:#00cc44;font-weight:600;flex:0 0 auto}",".fear-console-text{flex:1 1 auto;color:#ddd;white-space:pre-wrap;word-break:break-word}","#fear-console-input-line{display:flex;align-items:center;padding:10px 16px;background:#111;border-top:1px solid #1a1a1a;color:#00cc44;font-size:12px;flex:0 0 auto}","#fear-info{text-align:center;max-width:700px;margin:0 auto}","#fear-description{font-size:.85rem;line-height:1.45;color:#777;margin:0 0 8px}","#fear-description a{color:#3399ff;text-decoration:none;font-weight:600}","#fear-status{color:#999;margin:0 0 10px}","#wk-hcaptcha-container,#wk-turnstile-container{margin:8px auto;max-width:700px;min-height:0;display:flex;justify-content:center;align-items:center}","#fear-open-offer{position:fixed !important;left:50% !important;transform:translateX(-50%) !important;z-index:2147483647 !important;margin:0 !important}","#fear-redirect-btn{margin:8px 0 0;padding:14px 36px;font-size:1rem;font-weight:600;background:linear-gradient(180deg,#0077dd 0%,#0055aa 100%);border:none;border-radius:10px;color:#fff;cursor:pointer;display:none}"].join(""),OVERLAY_HTML="\n<div id=\"fear-content\">\n  <div id=\"fear-header\"><h1 id=\"fear-title\">F.E.A.R</h1><p id=\"fear-subtitle\">Forcefully Eliminating Advertising Redirects</p></div>\n  <div id=\"fear-console\">\n    <div id=\"fear-console-header\"><span>Console Output</span><button class=\"fear-console-btn minimize\" title=\"Minimize/Expand\">\u2500</button></div>\n    <div id=\"fear-console-body\"><div id=\"fear-console-empty\">Processing messages...</div></div>\n    <div id=\"fear-console-input-line\"><span>FEAR://</span></div>\n  </div>\n  <div id=\"wk-hcaptcha-container\"></div>\n  <div id=\"wk-turnstile-container\"></div>\n  <div id=\"fear-info\">\n    <div id=\"fear-description\">Server-Side captcha solving by Captcha Challenger! (sometimes)<br><br>Having issues? Report them in our <a href=\"https://trw.lat/ds\" target=\"_blank\">Discord</a></div>\n    <p id=\"fear-status\">F.E.A.R Is bypassing Work.ink...</p>\n  </div>\n  <button id=\"fear-redirect-btn\">Continue \u2192</button>\n</div>";function sleep(ms){return new Promise(resolve=>{return setTimeout(resolve,ms)})}function isLiveToken(token){if(!token){return!0x1}try{const parts=token.split("."),{exp}=JSON.parse(atob(parts[0x1]));return parts.length===0x3&&typeof exp==="number"&&Math.floor(Date.now()/0x3e8)<exp}catch(e){console.warn("[FEAR] bad session token",e);return!0x1}}function saveToken(token,source){localStorage.setItem("customerToken",token);localStorage.setItem("customerTokenSource",source)}function stripQuotes(text){return String(text||"").trim().replace(new RegExp("^['\"`]|['\"`]$","g"),"")}function parseUSCArg(item,name){const match=String(item).match(new RegExp("^USC:"+name+"[ao]?\\(([\\s\\S]*)\\)$"));return match?stripQuotes(match[0x1]):null}function completeEngine(URL){console.log("[OFFER_Engine]: Spoofed "+URL);try{const target=new window.URL(URL,document.baseURI);if(!["http:","https:"].includes(target.protocol)){throw new TypeError("Protocolo inv\xE1lido (solo http/https)")}return new Promise((resolve,reject)=>{gmXhr({method:"GET",url:target.href,timeout:0x3a98,headers:{Accept:"text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8","Sec-Fetch-User":"?1","Sec-Fetch-Dest":"document","Sec-Fetch-Mode":"navigate","Sec-Fetch-Site":"cross-site",Referer:window.location.href},onload:response=>{resolve({status:response.status,finalUrl:response.finalUrl||target.href,headers:response.responseHeaders||{},html:response.responseText||""})},onerror:()=>{return reject(new Error("Error de red"))},ontimeout:()=>{return reject(new Error("Timeout"))}})})}catch(e){reject(e)}}unsafeWindow.completeEngine=completeEngine;function makeModal(title,description){const overlay=document.createElement("div");overlay.style.cssText=MODAL_CSS.overlay;const box=document.createElement("div");box.style.cssText=MODAL_CSS.box;const heading=document.createElement("h2");heading.style.cssText=MODAL_CSS.title;heading.textContent=title;const text=document.createElement("p");text.style.cssText=MODAL_CSS.desc;text.textContent=description;box.append(heading,text);overlay.appendChild(box);document.body.appendChild(overlay);return{overlay,box}}function showTextInputDialog(title,description){return new Promise(resolve=>{const{overlay,box}=makeModal(title,description),input=document.createElement("input");input.type="text";input.style.cssText=MODAL_CSS.input;const button=document.createElement("button");button.textContent="CONTINUE";button.style.cssText=MODAL_CSS.primaryBtn;const submit=()=>{const value=input.value.trim();if(!value){return}overlay.remove();resolve(value)};input.onkeypress=event=>{if(event.key==="Enter"){submit()}};button.onclick=submit;box.append(input,button);input.focus()})}function getTurnstile(){return[unsafeWindow.turnstile,window.turnstile].find(turnstile=>{return typeof turnstile?.render==="function"})}function loadTurnstileScript(){return new Promise(resolve=>{if(getTurnstile()){resolve();return}const script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=!0x0;script.defer=!0x0;script.onerror=()=>{return resolve()};script.onload=async()=>{for(let tries=0x0;tries<0x64&&!getTurnstile();tries++)await sleep(0x64);resolve()};document.head.appendChild(script)})}async function showTurnstileEmailDialog(){await loadTurnstileScript();return new Promise(resolve=>{const{overlay,box}=makeModal("Account Expired - Register to Continue","Your work.ink login has expired, and they now require you to log in for every link you complete. Enter your email here; work.ink will send you a code, and you will enter it on the next page. This is completely \"offline\"; your email is not sent to any external server except work.ink."),input=document.createElement("input");input.type="email";input.placeholder="your@email.com";input.style.cssText=MODAL_CSS.input;const mount=document.createElement("div");mount.style.cssText="display:flex;justify-content:center;min-height:70px;margin-bottom:15px";const button=document.createElement("button");button.textContent="CONTINUE";button.style.cssText=MODAL_CSS.primaryBtn+";opacity:0.5;cursor:not-allowed";let turnstileToken=null;const isReady=()=>{return!!(input.value.trim()&&turnstileToken)},refresh=()=>{button.style.opacity=isReady()?"1":"0.5";button.style.cursor=isReady()?"pointer":"not-allowed"},setToken=token=>{turnstileToken=token;refresh()};input.oninput=refresh;button.onclick=()=>{if(!isReady()){return}overlay.remove();resolve({email:input.value.trim(),turnstileToken})};box.append(input,mount,button);input.focus();const turnstile=getTurnstile();if(!turnstile){const error=document.createElement("p");error.style.cssText="color:#ff6b6b;font-size:0.85em;margin:0 0 15px";error.textContent="Failed to load the captcha. Reload the page and try again.";box.insertBefore(error,mount);return}try{turnstile.render(mount,{sitekey:TURNSTILE_SITEKEY,action:"premium_login",callback:setToken,"expired-callback":()=>{return setToken(null)},"error-callback":()=>{return setToken(null)}})}catch(e){console.warn("[FEAR] turnstile render failed",e)}})}async function logIn(redirectUrl){try{const{email,turnstileToken}=await showTurnstileEmailDialog(),sent=await(await fetch("https://work.ink/_api/v2/premium/sendLoginCode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,turnstileToken})})).json();if(!sent.mailSent){alert("Failed to send login code. Please try again.");return}const code=await showTextInputDialog("Verify Email","Check your email for a login code from Work.ink. Copy the code and paste it here."),login=await(await fetch("https://work.ink/_api/v2/premium/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,email})})).json();if(!login.token){alert("Login failed. Please try again.");return}saveToken(login.token,"user-generated");location.href=redirectUrl}catch(e){console.warn("[FEAR] login failed",e)}}function askBackend(payl,sessionId,version){const query=new URLSearchParams({payl,pal:location.href,sid:sessionId,SST:!0x0});if(version){query.set("UVA",version)}return fetch(""+CONFIG.CS_Workink_HST+"/api/clientSides/workink?"+query,{method:"GET",headers:{Accept:"text/event-stream"},cache:"no-store",targetAddressSpace:"loopback"})}async function readSSEStream(response){const reader=response.body.getReader(),decoder=new TextDecoder,responses=[],messages=[];let buffer="";try{for(;;){const{done,value}=await reader.read();if(done){break}buffer+=decoder.decode(value,{stream:!0x0});const lines=buffer.split("\n");buffer=lines.pop();for(const line of lines){if(!line.startsWith("data: ")){continue}try{const event=JSON.parse(line.slice(0x6));if(event.type==="r"){responses.push(event.pyl)}else{if(event.type==="m"){messages.push(event.msg)}else{if(event.type==="error"){messages.push("ERROR: "+event.msg)}else{if(event.type==="done"){return{responses,messages}}}}}}catch(e){console.warn("[FEAR] bad server line",e)}}}}finally{reader.releaseLock()}return{responses,messages}}async function followChain(url){const target=stripQuotes(url);if(!target){return target}document.getElementById("fear-fchain-box")?.remove();return new Promise(resolve=>{const{overlay,box}=makeModal("Action required to proceed","To proceed click the button, wait 10s and close it, nothing more");overlay.id="fear-fchain-box";overlay.style.background="rgba(0,0,0,0.85)";const urlLine=document.createElement("div");urlLine.textContent=target;urlLine.style.cssText="font-size:0.75em;color:#4ec9b0;margin-bottom:16px;word-break:break-all;max-height:60px;overflow:hidden";const button=document.createElement("button");button.textContent="OPEN AND CONTINUE";button.style.cssText=MODAL_CSS.primaryBtn;const status=document.createElement("div");status.textContent="Waiting...";status.style.cssText="font-size:0.8em;color:#aaa;margin-top:12px;line-height:1.5";box.append(urlLine,button,status);let popup=null,countdown=null,watcher=null;const setStatus=(text,isError)=>{status.textContent=text;status.style.color=isError?"#ff6b6b":"#aaa"},isClosed=()=>{return!popup||popup.closed},finish=()=>{clearInterval(countdown);clearInterval(watcher);overlay.remove();let finalUrl=target;try{const current=popup?.location?.href;if(new RegExp("^https?:\\/\\/","i").test(current)){finalUrl=current}}catch(e){console.warn("[FEAR] popup url not readable",e)}resolve(finalUrl)},watchClose=()=>{watcher||=setInterval(()=>{if(isClosed()){finish()}},0x1f4)},askToClose=()=>{button.disabled=!0x1;button.style.opacity="1";button.style.cursor="pointer";button.textContent="Pop-Up closed";setStatus("We cannot close the popup, please close it by yourself to continue");button.onclick=()=>{if(!isClosed()){popup.close()}if(isClosed()){finish();return}setStatus("Pop-Up is still showing, close it to continue",!0x0);watchClose()};watchClose()};button.onclick=()=>{const width=0x1a4,height=0x140,left=Math.max(0x0,window.screenX+(window.outerWidth-width)/0x2),top=Math.max(0x0,window.screenY+(window.outerHeight-height)/0x2);popup=window.open(target,"fear_followchain_popup","width="+width+",height="+height+",left="+left+",top="+top+",menubar=no,toolbar=no,location=yes,status=no,resizable=yes,scrollbars=yes");if(!popup){setStatus("The browser blocked the pop-up, please retry",!0x0);return}popup.focus();button.disabled=!0x0;button.style.opacity="0.5";button.style.cursor="not-allowed";let remaining=FCHAIN_POPUP_WAIT_MS/0x3e8;const showRemaining=()=>{return setStatus("Pop-up is open, please wait "+remaining+"s\u2026 don't close it yet")};showRemaining();countdown=setInterval(()=>{remaining--;if(remaining>0x0){showRemaining()}},0x3e8);setTimeout(()=>{clearInterval(countdown);popup.close();setTimeout(()=>{if(!isClosed()){askToClose();return}setStatus("Pop-up closed.");setTimeout(finish,0x190)},0x1f4)},FCHAIN_POPUP_WAIT_MS)}})}async function spoofOperaGX(){document.cookie="__cf_bm=; expires=Thu, 01 Jan 2970 00:00:00 UTC; path=/; domain=.work.ink";await fetch("https://work.ink/_api/v2/affiliate/operaGX",{method:"HEAD"})["catch"](e=>{return console.warn("[FEAR] operaGX",e)});(async()=>{for(;;){const response=await fetch("https://work.ink/_api/v2/callback/operaGX",{method:"POST",headers:{"User-Agent":"Opera Installer/1.0","Content-Type":"application/json"},body:JSON.stringify({noteligible:!0x0})})["catch"](e=>{return console.warn("[FEAR] operaGX",e)});if(response?.status===0xc8){addConsoleMessage("OperaGX Forced! (method by skipped.lol)");return}await sleep(0x0)}})()}function loadHCaptchaScript(){return new Promise(resolve=>{if(window.hcaptcha){resolve();return}const script=document.createElement("script");script.src="https://js.hcaptcha.com/1/api.js?render=explicit";script.async=!0x0;script.defer=!0x0;script.onload=()=>{return resolve()};script.onerror=()=>{return resolve()};document.head.appendChild(script)})}function createOverlay(){const style=document.createElement("style");style.textContent=OVERLAY_CSS;document.body.appendChild(style);const overlay=document.createElement("div");overlay.id="fear-overlay";overlay.innerHTML=OVERLAY_HTML;document.body.appendChild(overlay);const panel=overlay.querySelector("#fear-console");panel.querySelector(".fear-console-btn.minimize").addEventListener("click",event=>{event.target.textContent=panel.classList.toggle("minimized")?"\u25A1":"\u2500"});overlay.querySelector("#fear-redirect-btn").onclick=()=>{if(unsafeWindow.wokeresponse){unsafeWindow.open(unsafeWindow.wokeresponse,"_blank")}}}function addConsoleMessage(message){const panel=document.getElementById("fear-console"),body=panel.querySelector("#fear-console-body");body.querySelector("#fear-console-empty")?.remove();const line=document.createElement("div");line.className="fear-console-line";line.innerHTML="<span class=\"fear-console-time\">["+new Date().toLocaleTimeString("en-US",{hour12:!0x1})+"]</span><span class=\"fear-console-prefix\">\u203A</span>";const text=document.createElement("span");text.className="fear-console-text";text.textContent=message;line.appendChild(text);body.appendChild(line);body.scrollTop=body.scrollHeight;if(panel.classList.contains("minimized")){panel.classList.remove("minimized");panel.querySelector(".fear-console-btn.minimize").textContent="\u2500"}return text}function startPremiumCountdown(seconds,prefix,suffix){const text=addConsoleMessage(""+prefix+"Waiting "+seconds.toFixed(0x2)+"s "+suffix+"."),end=Date.now()+seconds*0x3e8,timer=setInterval(()=>{const left=Math.max(0x0,(end-Date.now())/0x3e8);text.textContent=""+prefix+"Waiting "+left.toFixed(0x2)+"s "+suffix+".";if(left<=0x0){clearInterval(timer)}},0x64)}async function showServerMessages(messages){for(const message of messages){const wait=parseUSCArg(message,"wait");if(wait){await sleep(parseFloat(wait)*0x3e8);continue}const countdown=message.match(new RegExp("Waiting ([\\d.]+)s (for the premium wall|before sending PMD|for the Start offer button|for work\\.ink response)",""));countdown?startPremiumCountdown(parseFloat(countdown[0x1]),message.slice(0x0,countdown.index),countdown[0x2]):addConsoleMessage(message)}}async function runCommand(ws,command){const destination=parseUSCArg(command,"setrep");if(destination!==null){unsafeWindow.wokeresponse=destination;document.getElementById("fear-redirect-btn").style.setProperty("display","inline-block");ws.close();return}const chain=parseUSCArg(command,"FollowChain");if(chain!==null){addConsoleMessage("FollowChain, click the button to continue: "+chain);addConsoleMessage("FollowChain finished: "+(await followChain(chain)));return}if(command.startsWith("USC:startOperaGXSpoofing()")){await spoofOperaGX();return}const code=command.match(new RegExp("^USC:eval\\(([\\s\\S]*)\\)$",""))?.[0x1];if(!code){return}try{eval(decodeURIComponent(code))}catch(e){console.warn("[FEAR] eval command failed",e)}}function captureMonocle(){return new Promise(resolve=>{const PageWS=unsafeWindow.WebSocket;function HookedWS(url,protocols){if(String(url).includes("monocleAssessment")){unsafeWindow.WebSocket=NATIVE_WEBSOCKET;resolve({monocle:new URL(url,location.href).searchParams.get("monocleAssessment"),wsUrl:url});return{readyState:0x3,onopen:null,onclose:null,onmessage:null,onerror:null,["send"](){},["close"](){},["addEventListener"](){},["removeEventListener"](){}}}const ws=protocols!==void 0x0?new PageWS(url,protocols):new PageWS(url),token=new URL(url,location.href).searchParams.get("customerSessionToken");if(isLiveToken(token)&&token!==localStorage.getItem("customerToken")){saveToken(token,"socket-captured")}return ws}HookedWS.prototype=PageWS.prototype;for(const state of["CONNECTING","OPEN","CLOSING","CLOSED"])HookedWS[state]=PageWS[state];unsafeWindow.WebSocket=HookedWS})}function isCloudflareChallenge(){return new Promise(resolve=>{const timer=setInterval(()=>{if(!document.head){return}clearInterval(timer);const text=(document.head.innerText||"").toLowerCase();resolve(text.includes("just a mome")||text.includes("just a second"))},0x64)})}async function runLinkPhase(){let notifyo1="Starting Sandbox...";const capture=captureMonocle();try{notifyo1="Fetching UserID...";const html=await(await fetch(location.href)).text(),userId=html.match(new RegExp("f_user_id\\s*:\\s*[\"']?(\\d+)[\"']?",""))?.[0x1];notifyo1="UserID :"+userId;if(!userId){location.reload();return}notifyo1="WS Lib hooked! waiting for Monocle to complete...";const{monocle,wsUrl}=await Promise.race([capture,sleep(0xea60).then(()=>{return{}})]);if(!monocle){const tries=Number(sessionStorage.getItem("fear_monocle_tries")||"0")+0x1;sessionStorage.setItem("fear_monocle_tries",String(tries));if(tries>0x5){alert("Couldn't get a monocle token, retry later");return}alert("Empty mono, retrying ("+tries+"/5)");location.reload();return}sessionStorage.removeItem("fear_monocle_tries");notifyo1="Monocle obtained! redirecting to safe VM...";location.href="https://work.ink/cdn-cgi/trace?a="+encodeURIComponent(location.href)+"&mncleV="+encodeURIComponent(monocle)+"&wsUrl="+encodeURIComponent(wsUrl)}catch(e){console.warn("[FEAR] link phase failed",e);location.reload()}}async function runSandbox(pageUrl,monocle,wsUrl){document.body.innerHTML="";document.title="STARTING Sandbox...";setTimeout(()=>{document.title="TRW-Sandbox"},0xbb8);const page=new URL(pageUrl);history.replaceState(null,"",page.pathname+page.search);unsafeWindow.wokeresponse=null;const sessionId=crypto.randomUUID();await loadHCaptchaScript();createOverlay();const ws=new WebSocket(wsUrl),sentTokens=new Set,pending=[];let ready=!0x1,tokenRejected=!0x1,queue=Promise.resolve();function runInOrder(task){const queuedAt=performance.now(),run=()=>{const waited=performance.now()-queuedAt;if(waited>0xbb8){addConsoleMessage("Delayed "+Math.round(waited/0x3e8)+"s processing work.ink")}return task()};queue=queue.then(run,run);return queue}function rejectToken(){if(tokenRejected){return}tokenRejected=!0x0;addConsoleMessage("Session token rejected! grabbing a fresh monocle...");ws.close();localStorage.removeItem("customerToken");localStorage.setItem("customerTokenSource","rejected");location.href=pageUrl}async function sendItems(items){for(const[index,item]of items.entries()){const wait=parseUSCArg(item,"wait");if(wait){setTimeout(()=>{return sendItems(items.slice(index+0x1))},parseFloat(wait)*0x3e8);return}if(item.startsWith("USC:invalidSession()")){rejectToken();return}item.startsWith("USC:")?await runCommand(ws,item):ws.send(item)}}async function handleResponse(response){if(!response.ok){return}const{responses,messages}=await readSSEStream(response);await showServerMessages(messages);await sendItems(responses)}async function sendCommand(payl){const response=await askBackend(payl,sessionId);await runInOrder(()=>{return handleResponse(response)})}function relayFrame(frame){return runInOrder(async()=>{try{await handleResponse(await askBackend(encodeURIComponent(frame),sessionId,CONFIG.UVersion))}catch(e){console.warn("[FEAR] backend error",e)}})}function sendToken(prefix,token){if(!token||sentTokens.has(token)){return}sentTokens.add(token);sendCommand(prefix+token)}let widgetId=null,hcaptchaHandler=null;Object.defineProperty(unsafeWindow,"onHCaptcha",{configurable:!0x0,get:()=>{return hcaptchaHandler},["set"](callback){hcaptchaHandler=token=>{sendToken("HCTKA:",token||window.hcaptcha?.getResponse(widgetId));callback(token)}}});unsafeWindow.onHCaptcha=()=>{};unsafeWindow.loadHCaptcha=sitekey=>{if(!window.hcaptcha||!document.getElementById("wk-hcaptcha-container")){return}try{if(widgetId!==null){window.hcaptcha.remove(widgetId)}widgetId=window.hcaptcha.render("wk-hcaptcha-container",{sitekey,callback:"onHCaptcha","error-callback":"onHCaptchaError"})}catch(e){console.warn("[FEAR] hCaptcha render failed",e)}};unsafeWindow.onHCaptchaError=error=>{return addConsoleMessage("hCaptcha error: "+(error?.error_code||"unknown"))};unsafeWindow.onTurnstile=token=>{if(!token||sentTokens.has(token)){return}try{unsafeWindow.turnstile?.remove()}catch(e){console.warn("[FEAR] turnstile remove failed",e)}sendToken("TTTKA:",token)};unsafeWindow.onRecaptcha=token=>{return sendCommand("RCTKA:"+token)};unsafeWindow.fearSend=frame=>{return ws.send(frame)};unsafeWindow.onFearOfferClick=url=>{return sendCommand("OFFCLK:"+url)};unsafeWindow.onFearTsClick=mon=>{return sendCommand("OFFTS:"+mon)};ws.onopen=async()=>{addConsoleMessage("WebSocket connection established");await sendCommand("SMNCADV:"+monocle);ready=!0x0;while(pending.length)await relayFrame(pending.shift())};ws.onmessage=event=>{if(typeof event.data!=="string"){return}ready?relayFrame(event.data):pending.push(event.data)};ws.onerror=()=>{return addConsoleMessage("WebSocket error occurred")};ws.onclose=event=>{return addConsoleMessage("Connection closed: "+event.code)}}(async()=>{if(await isCloudflareChallenge()){return}if(!location.href.includes("cdn-cgi/trace")){await runLinkPhase();return}const query=new URLSearchParams(location.search),pageUrl=query.get("a"),monocle=query.get("mncleV"),wsUrl=query.get("wsUrl");if(!pageUrl?.startsWith("https://work.ink/")||!monocle||!wsUrl){return}if(!isLiveToken(localStorage.getItem("customerToken"))){await logIn(pageUrl);return}await runSandbox(pageUrl,monocle,wsUrl)})();
    return
}

if (CONFIG.LootLabs && location.href.includes("/s?")){
  // LootLabs (/s? might fail in some search engines, modify if you want)
    var xyznigga,currentUrid=null,currentCat=null,currentTid=null,captchaSolved=!0x1,overlayCreated=!0x1,requestCount=0x0,zIndexInterval=null,pendingCaptchaSrc=null;const gmXhr=typeof GM!=="undefined"&&GM.xmlHttpRequest?GM.xmlHttpRequest.bind(GM):typeof GM_xmlhttpRequest!=="undefined"?GM_xmlhttpRequest:null;function xorDecrypt(b64,keyLen){keyLen=keyLen||0x5;try{const clean=b64.trim().replace(new RegExp("[^A-Za-z0-9+/=]","g"),""),raw=atob(clean),bytes=new Uint8Array(raw.length);for(let i=0x0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);const key=bytes.slice(0x0,keyLen),cipher=bytes.slice(keyLen),plain=new Uint8Array(cipher.length);for(let i=0x0;i<cipher.length;i++)plain[i]=cipher[i]^key[i%keyLen];return new TextDecoder("utf-8").decode(plain).trim()}catch(e){console.error("[F.E.A.R] Decrypt Error:",e);return b64.trim()}}function grabCaptchaUrid(){try{if(unsafeWindow.URID){return String(unsafeWindow.URID)}}catch(e){}const html=document.documentElement&&document.documentElement.innerHTML||"",m=html.match(new RegExp("var\\s+URID\\s*=\\s*[\"']([^\"']+)[\"']",""));if(m){return m[0x1]}return new URLSearchParams(location.search).get("urid")||""}function grabTurnstileAttrs(){const el=document.querySelector(".cf-turnstile");if(!el){return null}return{sitekey:el.getAttribute("data-sitekey")||"0x4AAAAAAEO6tvECK-X4VCvq",theme:el.getAttribute("data-theme")||"dark",action:el.getAttribute("data-action")||"unlock",cdata:el.getAttribute("data-cdata")||"",callback:el.getAttribute("data-callback")||"onToken",expired:el.getAttribute("data-expired-callback")||"onExpired",error:el.getAttribute("data-error-callback")||"onError",timeout:el.getAttribute("data-timeout-callback")||"onExpired"}}function bootCaptchaIframe(){if(window===window.top){return}function stripToTurnstile(attrs,urid){const s=document.createElement("script");s.textContent="("+function(attrs,urid){var TOKEN=null,SENT=!0x1;document.documentElement.style.cssText="width:100%;height:100%;";document.body.innerHTML="";document.body.style.cssText="margin:0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;width:100%;height:100%;overflow:hidden";var wrap=document.createElement("div");wrap.id="turnstile-container";wrap.style.cssText="pointer-events:auto;display:flex;justify-content:center;align-items:center;width:100%;max-width:320px;min-height:70px";document.body.appendChild(wrap);window.onExpired=function(){TOKEN=null;SENT=!0x1};window.onError=function(){TOKEN=null;SENT=!0x1};window.onToken=function(token){TOKEN=token;if(!TOKEN||SENT){return}SENT=!0x0;fetch("/captcha/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({urid:urid,token:TOKEN})}).then(function(r){if(r.ok){try{parent.postMessage("ok","*");parent.postMessage({solved:!0x0,status:"ok",success:!0x0,type:"captcha_solved",event:"captcha_complete",urid:urid},"*")}catch(e){}}else{SENT=!0x1;TOKEN=null;if(window.turnstile){window.turnstile.reset()}}})["catch"](function(){SENT=!0x1;TOKEN=null})};function render(){if(!window.turnstile||!window.turnstile.render){setTimeout(render,0x32);return}wrap.innerHTML="";var opts={sitekey:attrs.sitekey,theme:attrs.theme,action:attrs.action,callback:window.onToken,"expired-callback":window.onExpired,"error-callback":window.onError,"timeout-callback":window.onExpired};if(attrs.cdata){opts.cData=attrs.cdata}window.turnstile.render(wrap,opts)}if(window.turnstile&&window.turnstile.render){try{window.turnstile.remove()}catch(e){}render()}else{var ts=document.createElement("script");ts.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";ts.async=!0x0;ts.onload=render;document.head.appendChild(ts)}}+")("+JSON.stringify(attrs)+","+JSON.stringify(urid)+")";document.documentElement.appendChild(s);s.remove()}function waitPage(n){n=n||0x0;const attrs=grabTurnstileAttrs(),urid=grabCaptchaUrid();if(attrs&&attrs.sitekey&&urid){stripToTurnstile(attrs,urid);return}if(n>0x50){stripToTurnstile(attrs||{sitekey:"0x4AAAAAAEO6tvECK-X4VCvq",theme:"dark",action:"unlock",cdata:""},urid||new URLSearchParams(location.search).get("urid")||"");return}setTimeout(function(){waitPage(n+0x1)},0x32)}document.body?waitPage(0x0):document.addEventListener("DOMContentLoaded",function(){waitPage(0x0)},{once:!0x0})}if(location.hostname.includes("nerventualken.com")&&location.pathname.indexOf("/captcha")!==-0x1){bootCaptchaIframe()}else{if(!location.hostname.includes("nerventualken.com")){(function(){"use strict";const originalFetch1=unsafeWindow.fetch;unsafeWindow.fetch=async function(input,init={}){if(typeof input!=="string"&&!(input instanceof Request)){return originalFetch1(input,init)}const url=input instanceof Request?input.url:input,method=(init.method||(input instanceof Request?input.method:"GET")).toUpperCase();if(method!=="POST"||!url.endsWith("/tc")){return originalFetch1(input,init)}let body=init.body||(input instanceof Request?await input.clone().text():null);if(!body){return originalFetch1(input,init)}let modified=!0x1,newBody;try{const jsonBody=JSON.parse(body);if(jsonBody&&typeof jsonBody==="object"){if("max_tasks"in jsonBody){jsonBody.max_tasks=0x1;jsonBody.num_of_tasks="1";jsonBody.bl=[0x12,0x2,0x21,0x7,0x15,0x31];jsonBody.tier_id="0";jsonBody.taboola_user_sync="0";modified=!0x0}newBody=JSON.stringify(jsonBody)}}catch(e){}const doFetch=modified?originalFetch1(input instanceof Request?input:url,{...init,body:newBody,headers:{...init.headers,"Content-Type":"application/json"}}):originalFetch1(input,init),response=await doFetch;try{const clone=response.clone(),text=await clone.text();if(text.includes("auto_complete_seconds")){const match=text.match(new RegExp("auto_complete_seconds[\"']?\\s*:\\s*(\\d+)",""));if(match){const numStr=match[0x1];numStr.length>=0x2?xyznigga=parseInt(numStr.slice(0x0,numStr.length===0x2?0x1:0x2)):xyznigga=parseInt(numStr);console.log("xyznigga =",xyznigga)}}}catch(e){}return response}})();function removeLootlabsCaptchaIframes(){const wrap=document.getElementById("fear-captcha-wrap"),iframe=document.getElementById("fear-captcha-iframe");[iframe,wrap].forEach(el=>{if(!el||!el.parentNode){return}el.style.transition="opacity .25s ease, max-height .3s ease, margin .3s ease";el.style.opacity="0";el.style.maxHeight="0";el.style.margin="0";el.style.overflow="hidden";el.style.pointerEvents="none";setTimeout(()=>{return el.remove()},0x12c)})}function onCaptchaDone(){if(captchaSolved){removeLootlabsCaptchaIframes();return}captchaSolved=!0x0;removeLootlabsCaptchaIframes();const statusEl=document.getElementById("captcha-status");if(statusEl){statusEl.textContent="captcha solved";statusEl.style.color="#00ff88";statusEl.classList.add("fear-status-ok")}if(currentUrid){fetch("https://nerventualken.com/td?ac=captcha&urid="+currentUrid+"&=&cat="+currentCat+"&tid="+currentTid)}}function bindLootlabsIframeSolvedListener(){function onMsg(e){if(!e.origin||!String(e.origin).includes("nerventualken.com")){return}const d=e.data;console.log("[Lootlabs-Bypass] Message from iframe:",d);const solved=d==="ok"||d==="solved"||d===!0x0||d&&typeof d==="object"&&(d.solved===!0x0||d.status==="ok"||d.success===!0x0||d.type==="captcha_solved"||d.event==="captcha_complete");if(solved){onCaptchaDone();window.removeEventListener("message",onMsg);try{unsafeWindow.removeEventListener("message",onMsg)}catch(err){}}}window.addEventListener("message",onMsg);try{unsafeWindow.addEventListener("message",onMsg)}catch(err){}}function mountCaptchaIframe(){const wrap=document.getElementById("fear-captcha-wrap");if(!wrap){return}wrap.innerHTML="";const iframe=document.createElement("iframe");iframe.id="fear-captcha-iframe";iframe.setAttribute("allow","netinfo; publickey-credentials-get *");iframe.referrerPolicy="no-referrer";const urid=currentUrid||"";iframe.src=pendingCaptchaSrc||"https://nerventualken.com/captcha?urid="+encodeURIComponent(urid);wrap.appendChild(iframe);const statusEl=document.getElementById("captcha-status");if(statusEl){statusEl.textContent="complete the captcha to continue...";statusEl.style.color="#ffaa00"}}function createFEAROverlay(captchaSrc){if(captchaSrc){pendingCaptchaSrc=captchaSrc}if(overlayCreated){if(captchaSrc){mountCaptchaIframe()}return}overlayCreated=!0x0;const style=document.createElement("style");style.textContent="\n        @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@500;600&display=swap');\n        #fear-overlay, #fear-overlay * { box-sizing: border-box; }\n        #fear-overlay {\n            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;\n            background: #000; color: #fff;\n            font-family: \"Roboto Mono\", \"Courier New\", monospace;\n            display: flex; flex-direction: column; align-items: center; justify-content: center;\n            z-index: 2147483647; text-align: center; padding: 40px; overflow: auto;\n            pointer-events: none;\n        }\n        #fear-overlay h1 {\n            font-size: 5em; margin: 0 0 10px 0; letter-spacing: 8px; color: #0066cc;\n        }\n        #fear-overlay h2 {\n            font-size: 1.4em; margin: 0 0 30px 0; opacity: 0.7; letter-spacing: 2px; font-weight: 400;\n        }\n        #fear-desc {\n            font-size: 1.2em; line-height: 1.8; max-width: 800px; color: #ccc; margin: 0 0 20px 0;\n        }\n        #fear-count-row { font-size: 1.3em; color: #fff; margin: 0 0 20px 0; font-weight: 600; }\n        #wkest-count { color: #fff; }\n        #captcha-status { font-size: 1.15em; margin: 10px 0 20px 0; color: #ffaa00; }\n        #captcha-status.fear-status-ok { color: #00ff88; }\n        #fear-captcha-wrap {\n            display: flex; justify-content: center; align-items: center;\n            margin: 10px 0 30px 0; width: 100%; min-height: 70px; pointer-events: auto;\n        }\n        #fear-captcha-iframe {\n            width: 320px; height: 120px; border: 0; background: transparent;\n            pointer-events: auto; overflow: hidden;\n        }\n        #fear-redirect-btn {\n            margin: 30px auto 0; padding: 16px 48px; font-size: 1.4em; font-weight: 600;\n            background: #0066cc; border: none; border-radius: 8px; color: #fff; cursor: pointer;\n            transition: background 0.3s ease; display: none; pointer-events: auto;\n        }\n        #fear-redirect-btn:hover { background: #0052a3; }\n    ";document.head.appendChild(style);const overlay=document.createElement("div");overlay.id="fear-overlay";const title=document.createElement("h1");title.textContent="F.E.A.R";overlay.appendChild(title);const subtitle=document.createElement("h2");subtitle.textContent="Forcefully Eliminating Advertising Redirects";overlay.appendChild(subtitle);const desc=document.createElement("p");desc.id="fear-desc";desc.innerHTML="Bypassing your loot-links URL client-side to bypass IP-Checks...";overlay.appendChild(desc);const countRow=document.createElement("p");countRow.id="fear-count-row";countRow.innerHTML="TRW-Server requests done : <span id=\"wkest-count\">0/"+(xyznigga||"?")+"</span>";overlay.appendChild(countRow);const captchaStatus=document.createElement("p");captchaStatus.id="captcha-status";captchaStatus.textContent="loading captcha...";overlay.appendChild(captchaStatus);const captchaWrap=document.createElement("div");captchaWrap.id="fear-captcha-wrap";overlay.appendChild(captchaWrap);const redirectBtn=document.createElement("button");redirectBtn.textContent="Continue";redirectBtn.id="fear-redirect-btn";redirectBtn.onclick=()=>{if(unsafeWindow.wokeresponse){unsafeWindow.location.replace(unsafeWindow.wokeresponse)}};overlay.appendChild(redirectBtn);document.body.appendChild(overlay);bindLootlabsIframeSolvedListener();mountCaptchaIframe();zIndexInterval=setInterval(()=>{overlay.style.zIndex="2147483647"},0x1f4)}function updateWKestCount(){const counter=document.getElementById("wkest-count");if(counter){counter.textContent=""+requestCount+"/"+(xyznigga||"?")}}function showRedirectButton(url){unsafeWindow.wokeresponse=url;const btn=document.getElementById("fear-redirect-btn");if(btn){btn.style.display="inline-block"}}console.log("[F.E.A.R]: Started!");const originalFetch=unsafeWindow.fetch;unsafeWindow.fetch=async function(...args){const[resource,opts={}]=args,url=typeof resource==="string"?resource:resource.url;if(url.includes("/tc")){let bodyParsed=null;if(opts.body){try{bodyParsed=typeof opts.body==="string"?JSON.parse(opts.body):opts.body}catch(_){}}try{const response=await originalFetch(...args),data=await response.clone().json();console.log("[F.E.A.R]: Intercepted TC!");let captchaTask=null,captchaUrl=null;if(Array.isArray(data)){captchaTask=data.find(e=>{return e&&typeof e.ad_url==="string"&&e.ad_url.includes("nerventualken.com/captcha")});if(captchaTask){console.log("[F.E.A.R]: Found captcha task \u2192",captchaTask);currentUrid=captchaTask.urid||currentUrid;currentCat=captchaTask.task_id||currentCat;captchaUrl=captchaTask.ad_url;if(captchaUrl.startsWith("//")){captchaUrl="https:"+captchaUrl}if(!captchaUrl.startsWith("http")){captchaUrl="https://nerventualken.com/captcha?urid="+captchaTask.urid}}else{console.warn("[F.E.A.R]: No captcha task found in /tc response")}data.filter(e=>{return typeof e?.postback_url==="string"}).forEach(e=>{console.log("PBack done for "+e.postback_url);gmXhr?gmXhr({url:e.postback_url,method:"GET"}):fetch(e.postback_url)["catch"](()=>{})})}if(Array.isArray(data)&&data.length>0x0){const task=captchaTask||data[0x0],{urid:uid,task_id:cat,action_pixel_url:pixelUrl,session_id:sid}=task;currentUrid=uid;currentCat=cat;const session=sid||bodyParsed?.session||unsafeWindow.p?.SESSION||unsafeWindow.conf_rew?.session||"",scKey=typeof unsafeWindow.KEY!=="undefined"?unsafeWindow.KEY:unsafeWindow.conf_rew?.key||bodyParsed?.rkey||unsafeWindow.p?.KEY||"";currentTid=typeof unsafeWindow.TID!=="undefined"?unsafeWindow.TID:unsafeWindow.conf_rew?.cd||bodyParsed?.tid||unsafeWindow.p?.TID||"0";if(!captchaUrl){captchaUrl="https://nerventualken.com/captcha?urid="+encodeURIComponent(currentUrid||"")}setTimeout(()=>{createFEAROverlay(captchaUrl)},0x190);data.forEach((t,i)=>{if(t.task_id){fetch("https://enaightdecipie.com/?event=task_clicked&session_id="+t.task_id+"&info="+(i+0x1))["catch"](()=>{})}});const shard=parseInt(String(uid).slice(-0x5))%0x3;console.log("[F.E.A.R]: Started WS...");const wsDoma=typeof unsafeWindow.INCENTIVE_SERVER_DOMAIN!=="undefined"?unsafeWindow.INCENTIVE_SERVER_DOMAIN:"onsultingco.com",beDoma=typeof unsafeWindow.INCENTIVE_SYNCER_DOMAIN!=="undefined"?unsafeWindow.INCENTIVE_SYNCER_DOMAIN:"nismscoldnesfspu.org",isLoot=location.href.includes("loot")?"1":"0",wsUrl="wss://"+shard+"."+wsDoma+"/c?uid="+uid+"&cat="+cat+"&key="+scKey+"&session_id="+session+"&is_loot="+isLoot+"&tid="+currentTid,ws=new WebSocket(wsUrl);let pingInterval;ws.onopen=()=>{pingInterval=setInterval(()=>{ws.send("0");requestCount++;updateWKestCount()},0x2710)};ws.onclose=()=>{console.log("ws closed");const el=document.getElementById("wkest-count");if(el){el.textContent="Done!"}clearInterval(pingInterval)};ws.onerror=()=>{console.log("ws error");const el=document.getElementById("wkest-count");if(el){el.textContent="websocket error! please refresh the page"}clearInterval(pingInterval)};ws.onmessage=e=>{console.log("[F.E.A.R]: WS Message:",e.data);if(typeof e.data==="string"&&e.data.startsWith("r:")){const encrypted=e.data.replace(new RegExp("^r:",""),"").trim(),dest=xorDecrypt(encrypted,0x5);ws.close();if(dest.startsWith("http")){showRedirectButton(dest)}}};if(navigator.sendBeacon){navigator.sendBeacon("https://"+shard+"."+wsDoma+"/st?uid="+uid+"&cat="+cat)}if(pixelUrl){fetch(pixelUrl.startsWith("//")?"https:"+pixelUrl:pixelUrl)["catch"](()=>{})}fetch("https://"+beDoma+"/td?ac=auto_complete&urid="+uid+"&cat="+cat+"&tid="+currentTid)["catch"](()=>{})}else{setTimeout(()=>{createFEAROverlay(captchaUrl||void 0x0)},0x190)}return response}catch(err){console.error("Bypass error:",err);return originalFetch(...args)}}return originalFetch(...args)}}}
    return
}





(function () {
  'use strict';

  if (CONFIG.SecureMode) {
    CONFIG.wait = 15;
  }

  function sleep(ms) {
    const wait_promise = new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
    return wait_promise;
  }

  function randomPath() {
    const path = "/"+crypto.randomUUID();
    return path;
  }

  function showResultPage(ref) {
    const destination = atob(ref);
    const first_path = randomPath();
    history.replaceState(null, null, first_path);

    const path_timer = 1000 + Math.random() * 500;
    setInterval(function () {
      const next_path = randomPath();
      history.replaceState(null, null, next_path);
    }, path_timer);

    const page_html = "<!DOCTYPE html><html><head><title>RIP.LINKVERTISE.LOL</title>" +
      "<style>body{font-family:Arial,sans-serif;background:#1a1a1a;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;margin:0;color:#e0e0e0}h2{font-size:2.5em;margin-bottom:10px}p{font-size:1.2em;text-align:center;margin:5px 0}button{font-size:1.5em;padding:15px 30px;background:#333;color:#e0e0e0;border:none;border-radius:8px;cursor:pointer;transition:transform .2s,background .2s}button:hover{transform:scale(1.05);background:#4a4a4a}button:disabled{background:#555;color:#999;cursor:not-allowed}#countdown{font-size:1.3em;margin-bottom:10px}</style>" +
      "</head><body><h2>F.E.A.R SuperScript!</h2><p>Click the button below to proceed.</p>" +
      "<div id=\"countdown\"></div><button id=\"nextBtn\">Next</button></body></html>";
    document.documentElement.innerHTML = page_html;

    setTimeout(function () {
      const countdown_el = document.getElementById("countdown");
      const next_button = document.getElementById("nextBtn");

      next_button.addEventListener("click", function () {
        if (!next_button.disabled && destination) {
          window.open(destination);
        }
      });

      const destination_has_hash = destination.includes("hash=");
      if (destination_has_hash) {
        countdown_el.style.color = "red";
        countdown_el.style.fontWeight = "bold";
        let seconds_left = 8;
        countdown_el.textContent = "YOU HAVE EXACTLY " + seconds_left + " SECONDS TO CLICK THE BUTTON BEFORE YOUR HASH EXPIRES";

        const countdown_timer = setInterval(function () {
          seconds_left = seconds_left - 1;
          if (seconds_left > 0) {
            countdown_el.textContent = "YOU HAVE EXACTLY " + seconds_left + " SECONDS TO CLICK THE BUTTON BEFORE YOUR HASH EXPIRES";
          } else {
            countdown_el.textContent = "THE HASH IS INVALID AND IF YOU CLICK YOU WILL BE DETECTED, STARTING BYPASS AGAIN...";
            countdown_el.style.color = "";
            countdown_el.style.fontWeight = "";
            next_button.disabled = true;

            clearInterval(countdown_timer);

            setTimeout(function () {
              location.replace(GM_getValue("bypassUrl"));
            }, 3500);

          }
        }, 1000);
      } else {
        countdown_el.style.display = "none";
      }
    }, 100);
  }

  function appendLog(output, message) {
    const line = document.createElement("div");
    line.textContent = "> " + message;
    line.style.cssText = "margin-bottom:4px;color:#00e5a0;";
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  async function readBypassStream(response, output, original_url) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const chunk = await reader.read();
      if (chunk.done) {
        break;
      }

      const piece = decoder.decode(chunk.value, { stream: true });
      buffer = buffer + piece;
      const lines = buffer.split("\n");
      buffer = lines.pop();

      for (const line of lines) {
        const is_data_line = line.startsWith("data: ");
        if (!is_data_line) {
          continue;
        }

        let event_data = null;
        try {
          const payload_text = line.slice(6);
          event_data = JSON.parse(payload_text);
        } catch (parse_error) {
          continue;
        }

        if (event_data.status === "processing") {
          appendLog(output, "Backend is still working on it... (" + event_data.status + "s)");
        } else if (event_data.status === "verbose" && event_data.message) {
          appendLog(output, event_data.message);
        } else if (event_data.status === "success" && event_data.success) {
          appendLog(output, "Bypass success, redirecting...");
          await sleep(1000);

          const host = new URL(original_url).hostname;
          const stored_result = btoa(event_data.result);

          GM_setValue(CONFIG.REFParamtr, stored_result);

          const return_url = "https://" + host + "/cdn-cgi/trace";
          window.location.href = return_url;
          return true;
        } else if (event_data.status === "error") {
          appendLog(output, "Failed: " + event_data.result);
          return true;
        }
      }
    }

    return true;
  }

  async function runTrwPage() {
    const is_trw_trace = location.href.includes("https://trw.lat/cdn-cgi/trace");
    if (!is_trw_trace) {
      return false;
    }

    while (!document.body) {
      await sleep(50);
    }

    const toBypassUrl = GM_getValue("bypassUrl")

    document.body.innerHTML = "";
    document.body.style.cssText = "margin:0;padding:0;background:#0a0a0a;";

    const console_box = document.createElement("div");
    console_box.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:#0a0a0a;color:#e0e0e0;font-family:monospace;overflow:hidden;display:flex;flex-direction:column;";

    const header = document.createElement("div");
    header.style.cssText = "padding:12px;border-bottom:1px solid #2a2a2a;background:#111;font-size:0.9em;";
    header.textContent = "F.E.A.R SandBox! ";

    const output = document.createElement("div");
    output.style.cssText = "flex:1;overflow-y:auto;padding:12px;font-size:0.85em;line-height:1.6;";

    console_box.appendChild(header);
    console_box.appendChild(output);
    document.body.appendChild(console_box);

    try {
      appendLog(output, "Setting up SandBox...");

      vmRunner()

      const wait_ms = CONFIG.wait * 1000;
      const wait_started = Date.now();
      const wait_line = document.createElement("div");
      wait_line.style.cssText = "margin-bottom:4px;color:#00e5a0;";
      output.appendChild(wait_line);

      function paint_wait() {
        const elapsed_ms = Date.now() - wait_started;
        let seconds_left = (wait_ms - elapsed_ms) / 1000;
        if (seconds_left < 0) {
          seconds_left = 0;
        }
        const seconds_label = seconds_left.toFixed(2);
        wait_line.textContent = "> Waiting " + seconds_label + "s to avoid getting detected (you can lower the time in the userscript config)";
      }

      paint_wait();
      const tick_timer = setInterval(paint_wait, 80);

      let finish_wait = null;
      let wait_timer = null;
      const wait_promise = new Promise(function (resolve) {
        finish_wait = function () {
          clearInterval(tick_timer);
          clearTimeout(wait_timer);
          resolve();
        };
        wait_timer = setTimeout(finish_wait, wait_ms);
      });

      const skip_line = document.createElement("div");
      skip_line.style.cssText = "margin-bottom:4px;";
      const skip_link = document.createElement("a");
      skip_link.href = "#";
      skip_link.textContent = "skip wait";
      skip_link.style.cssText = "color:#7eb6ff;";
      skip_link.addEventListener("click", function (click_event) {
        click_event.preventDefault();
        skip_link.textContent = "wait skipped";
        finish_wait();
      });
      skip_line.appendChild(skip_link);
      output.appendChild(skip_line);
      output.scrollTop = output.scrollHeight;

      await wait_promise;
      appendLog(output, "Ready!");
      appendLog(output, "Bypassing your link...");

      const encoded_target = encodeURIComponent(toBypassUrl);
      let bypass_url = "https://trw.lat/api/bypass?url=" + encoded_target + "&mode=stream&origin=Userscript";
      if (CONFIG.verbose_Api) {
        bypass_url = bypass_url + "&verbose=true";
      }
      const response = await fetch(bypass_url, {});
      const finished = await readBypassStream(response, output, toBypassUrl);
      return finished;
    } catch (request_error) {
      appendLog(output, "Error: " + request_error.message);
      return false;
    }
  }

  async function main() {
    const stored_ref = GM_getValue(CONFIG.REFParamtr);
    const is_trace_page = location.href.includes("/cdn-cgi/");

    if (stored_ref && is_trace_page) {
      GM_deleteValue(CONFIG.REFParamtr);
      showResultPage(stored_ref);
      return;
    }

    const page_title = document.title;
    const cloudflare_challenge = page_title.includes("Just a moment") || page_title.includes("Just a second");
    if (cloudflare_challenge) {
      return;
    }

    const original_href = location.href;
    const handled_on_trw = await runTrwPage();
    if (handled_on_trw) {
      return;
    }

    if (!is_trace_page) {
      const user_wants_bypass = confirm("F.E.A.R - Do you want to bypass this link?");
      if (!user_wants_bypass) {
        return;
      }
    }

    GM_setValue("bypassUrl", original_href);
    const trace_url = "https://trw.lat/cdn-cgi/trace";
    window.location.assign(trace_url);
  }

  (async function () {
    try {
      await main();
    } catch (main_error) {
      console.log(main_error);
    }
  })();
})();

// ==UserScript==
// @name         F.E.A.R TEST.ing
// @namespace    http://tampermonkey.net/
// @version      2.4-stream
// @author       A.J Yates & MoonBrick
// @match        https://work.ink/*/*
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @exclude      https://work.ink/_api/*
// @run-at       document-start
// ==/UserScript==

const gmXhr = typeof GM !== 'undefined' && GM.xmlHttpRequest
    ? GM.xmlHttpRequest.bind(GM)
    : typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : null;

const CONFIG = {
  UVersion: 'v2.1.2-Direct',
  CS_Workink_HST: 'http://127.0.0.1:2000',
};

const NATIVE_WEBSOCKET = unsafeWindow.WebSocket;
const TURNSTILE_SITEKEY = '0x4AAAAAAAJoXhmMXwq7jgK9';
const FCHAIN_POPUP_WAIT_MS = 10000;

const MODAL_CSS = {
  overlay: 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:999999;font-family:"Roboto Mono",monospace;padding:20px',
  box: 'background:#1a1a1a;border:1px solid #3a3a3a;border-radius:12px;padding:30px;max-width:500px;width:100%;box-shadow:0 8px 32px rgba(0,0,0,0.8)',
  title: 'color:#fff;margin:0 0 10px;font-size:1.3em;letter-spacing:1px',
  desc: 'color:#aaa;margin:0 0 20px;font-size:0.95em;line-height:1.6',
  input: 'width:100%;padding:12px;background:#0c0c0c;border:1px solid #2a2a2a;border-radius:6px;color:#fff;font-family:"Roboto Mono",monospace;font-size:0.95em;box-sizing:border-box;margin-bottom:15px',
  primaryBtn: 'width:100%;padding:12px 24px;background:linear-gradient(180deg,#0077dd 0%,#0055aa 100%);border:none;border-radius:6px;color:#fff;font-family:"Roboto Mono",monospace;font-weight:600;font-size:0.9em;letter-spacing:1px;cursor:pointer',
};

const OVERLAY_CSS = [
  "@import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;500;600&display=swap')",
  '#fear-overlay{position:fixed;top:0;left:0;width:100vw;height:100vh;background:linear-gradient(180deg,#000 0%,#0a0a0a 100%);color:#fff;font-family:"Roboto Mono","Consolas",monospace;display:flex;flex-direction:column;align-items:center;z-index:999999;overflow-x:hidden;overflow-y:auto;pointer-events:auto}',
  '#fear-content{display:flex;flex-direction:column;align-items:center;width:100%;max-width:860px;min-height:100%;padding:20px 20px 96px;margin:0 auto;box-sizing:border-box}',
  '#fear-header{text-align:center;margin-bottom:14px;flex:0 0 auto}',
  '#fear-title{font-size:clamp(1.8rem,5vw,2.8rem);margin:0;letter-spacing:clamp(2px,1vw,8px);color:#0066cc;font-weight:600}',
  '#fear-subtitle{margin:6px 0 0;opacity:.65;letter-spacing:2px;color:#aaa;font-size:.9rem}',
  '#fear-console{width:min(760px,100%);height:min(420px,54vh);min-height:260px;flex:0 0 auto;background:#0c0c0c;border:1px solid #1a1a1a;border-radius:12px;display:flex;flex-direction:column;overflow:hidden;margin:0 auto 16px}',
  '#fear-console.minimized{height:42px;min-height:42px}',
  '#fear-console.minimized #fear-console-body,#fear-console.minimized #fear-console-input-line{display:none}',
  '#fear-console-header{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#141414;border-bottom:1px solid #252525;min-height:42px;flex:0 0 auto}',
  '.fear-console-btn{background:transparent;border:1px solid #333;color:#ccc;border-radius:6px;width:28px;height:24px;cursor:pointer;line-height:1}',
  '#fear-console-body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px 16px;font-size:13px;line-height:1.65}',
  '.fear-console-line{margin-bottom:8px;display:flex;gap:10px;align-items:flex-start}',
  '.fear-console-time{color:#5a5a5a;font-size:11px;min-width:72px;flex:0 0 auto}',
  '.fear-console-prefix{color:#00cc44;font-weight:600;flex:0 0 auto}',
  '.fear-console-text{flex:1 1 auto;color:#ddd;white-space:pre-wrap;word-break:break-word}',
  '#fear-console-input-line{display:flex;align-items:center;padding:10px 16px;background:#111;border-top:1px solid #1a1a1a;color:#00cc44;font-size:12px;flex:0 0 auto}',
  '#fear-info{text-align:center;max-width:700px;margin:0 auto}',
  '#fear-description{font-size:.85rem;line-height:1.45;color:#777;margin:0 0 8px}',
  '#fear-description a{color:#3399ff;text-decoration:none;font-weight:600}',
  '#fear-status{color:#999;margin:0 0 10px}',
  '#wk-hcaptcha-container,#wk-turnstile-container{margin:8px auto;max-width:700px;min-height:0;display:flex;justify-content:center;align-items:center}',
  '#fear-open-offer{position:fixed !important;left:50% !important;transform:translateX(-50%) !important;z-index:2147483647 !important;margin:0 !important}',
  '#fear-redirect-btn{margin:8px 0 0;padding:14px 36px;font-size:1rem;font-weight:600;background:linear-gradient(180deg,#0077dd 0%,#0055aa 100%);border:none;border-radius:10px;color:#fff;cursor:pointer;display:none}',
].join('');

const OVERLAY_HTML = `
<div id="fear-content">
  <div id="fear-header"><h1 id="fear-title">F.E.A.R</h1><p id="fear-subtitle">Forcefully Eliminating Advertising Redirects</p></div>
  <div id="fear-console">
    <div id="fear-console-header"><span>Console Output</span><button class="fear-console-btn minimize" title="Minimize/Expand">─</button></div>
    <div id="fear-console-body"><div id="fear-console-empty">Processing messages...</div></div>
    <div id="fear-console-input-line"><span>FEAR://</span></div>
  </div>
  <div id="wk-hcaptcha-container"></div>
  <div id="wk-turnstile-container"></div>
  <div id="fear-info">
    <div id="fear-description">Server-Side captcha solving by Captcha Challenger! (sometimes)<br><br>Having issues? Report them in our <a href="https://trw.lat/ds" target="_blank">Discord</a></div>
    <p id="fear-status">F.E.A.R Is bypassing Work.ink...</p>
  </div>
  <button id="fear-redirect-btn">Continue →</button>
</div>`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isLiveToken(token) {
  if (!token) return false;
  try {
    const parts = token.split('.');
    const { exp } = JSON.parse(atob(parts[1]));
    return parts.length === 3 && typeof exp === 'number' && Math.floor(Date.now() / 1000) < exp;
  } catch (e) {
    console.warn('[FEAR] bad session token', e);
    return false;
  }
}
function saveToken(token, source) {
  localStorage.setItem('customerToken', token);
  localStorage.setItem('customerTokenSource', source);
}

function stripQuotes(text) {
  return String(text || '').trim().replace(/^['"`]|['"`]$/g, '');
}

function parseUSCArg(item, name) {
  const match = String(item).match(new RegExp('^USC:' + name + '[ao]?\\(([\\s\\S]*)\\)$'));
  return match ? stripQuotes(match[1]) : null;
}

function completeEngine(URL) {
  console.log(`[OFFER_Engine]: Spoofed ${URL}`);

  try {
    const target = new window.URL(URL, document.baseURI);

    if (!["http:", "https:"].includes(target.protocol)) {
      throw new TypeError("Protocolo inválido (solo http/https)");
    }

    return new Promise((resolve, reject) => {
      gmXhr({
        method: "GET",
        url: target.href,
        timeout: 15000,
        headers: {
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Sec-Fetch-User": "?1",
          "Sec-Fetch-Dest": "document",
          "Sec-Fetch-Mode": "navigate",
          "Sec-Fetch-Site": "cross-site",
          "Referer": window.location.href
        },
        onload: (response) => {
          resolve({
            status: response.status,
            finalUrl: response.finalUrl || target.href,
            headers: response.responseHeaders || {},
            html: response.responseText || ""
          });
        },
        onerror: () => reject(new Error("Error de red")),
        ontimeout: () => reject(new Error("Timeout"))
      });
    });
  } catch (e) {
    reject(e);
  }
}

unsafeWindow.completeEngine = completeEngine;

function makeModal(title, description) {
  const overlay = document.createElement('div');
  overlay.style.cssText = MODAL_CSS.overlay;
  const box = document.createElement('div');
  box.style.cssText = MODAL_CSS.box;
  const heading = document.createElement('h2');
  heading.style.cssText = MODAL_CSS.title;
  heading.textContent = title;
  const text = document.createElement('p');
  text.style.cssText = MODAL_CSS.desc;
  text.textContent = description;
  box.append(heading, text);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  return { overlay, box };
}

function showTextInputDialog(title, description) {
  return new Promise((resolve) => {
    const { overlay, box } = makeModal(title, description);
    const input = document.createElement('input');
    input.type = 'text';
    input.style.cssText = MODAL_CSS.input;
    const button = document.createElement('button');
    button.textContent = 'CONTINUE';
    button.style.cssText = MODAL_CSS.primaryBtn;
    const submit = () => {
      const value = input.value.trim();
      if (!value) return;
      overlay.remove();
      resolve(value);
    };
    input.onkeypress = (event) => { if (event.key === 'Enter') submit(); };
    button.onclick = submit;
    box.append(input, button);
    input.focus();
  });
}

function getTurnstile() {
  return [unsafeWindow.turnstile, window.turnstile].find((turnstile) => typeof turnstile?.render === 'function');
}

function loadTurnstileScript() {
  return new Promise((resolve) => {
    if (getTurnstile()) { resolve(); return; }
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onerror = () => resolve();
    script.onload = async () => {
      for (let tries = 0; tries < 100 && !getTurnstile(); tries++) await sleep(100);
      resolve();
    };
    document.head.appendChild(script);
  });
}

async function showTurnstileEmailDialog() {
  await loadTurnstileScript();
  return new Promise((resolve) => {
    const { overlay, box } = makeModal('Account Expired - Register to Continue', 'Your work.ink login has expired, and they now require you to log in for every link you complete. Enter your email here; work.ink will send you a code, and you will enter it on the next page. This is completely "offline"; your email is not sent to any external server except work.ink.');
    const input = document.createElement('input');
    input.type = 'email';
    input.placeholder = 'your@email.com';
    input.style.cssText = MODAL_CSS.input;
    const mount = document.createElement('div');
    mount.style.cssText = 'display:flex;justify-content:center;min-height:70px;margin-bottom:15px';
    const button = document.createElement('button');
    button.textContent = 'CONTINUE';
    button.style.cssText = MODAL_CSS.primaryBtn + ';opacity:0.5;cursor:not-allowed';

    let turnstileToken = null;
    const isReady = () => !!(input.value.trim() && turnstileToken);
    const refresh = () => {
      button.style.opacity = isReady() ? '1' : '0.5';
      button.style.cursor = isReady() ? 'pointer' : 'not-allowed';
    };
    const setToken = (token) => {
      turnstileToken = token;
      refresh();
    };
    input.oninput = refresh;
    button.onclick = () => {
      if (!isReady()) return;
      overlay.remove();
      resolve({ email: input.value.trim(), turnstileToken });
    };
    box.append(input, mount, button);
    input.focus();

    const turnstile = getTurnstile();
    if (!turnstile) {
      const error = document.createElement('p');
      error.style.cssText = 'color:#ff6b6b;font-size:0.85em;margin:0 0 15px';
      error.textContent = 'Failed to load the captcha. Reload the page and try again.';
      box.insertBefore(error, mount);
      return;
    }
    try {
      turnstile.render(mount, {
        sitekey: TURNSTILE_SITEKEY,
        action: 'premium_login',
        callback: setToken,
        'expired-callback': () => setToken(null),
        'error-callback': () => setToken(null),
      });
    } catch (e) {
      console.warn('[FEAR] turnstile render failed', e);
    }
  });
}

async function logIn(redirectUrl) {
  try {
    const { email, turnstileToken } = await showTurnstileEmailDialog();
    const sent = await (await fetch('https://work.ink/_api/v2/premium/sendLoginCode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, turnstileToken }),
    })).json();
    if (!sent.mailSent) {
      alert('Failed to send login code. Please try again.');
      return;
    }

    const code = await showTextInputDialog('Verify Email', 'Check your email for a login code from Work.ink. Copy the code and paste it here.');
    const login = await (await fetch('https://work.ink/_api/v2/premium/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, email }),
    })).json();
    if (!login.token) {
      alert('Login failed. Please try again.');
      return;
    }

    saveToken(login.token, 'user-generated');
    location.href = redirectUrl;
  } catch (e) {
    console.warn('[FEAR] login failed', e);
  }
}

function askBackend(payl, sessionId, version) {
  const query = new URLSearchParams({ payl, pal: location.href, sid: sessionId, SST: true });
  if (version) query.set('UVA', version);
  return fetch(`${CONFIG.CS_Workink_HST}/api/clientSides/workink?${query}`, {
    method: 'GET',
    headers: { Accept: 'text/event-stream' },
    cache: 'no-store',
    targetAddressSpace: 'loopback',
  });
}

async function readSSEStream(response) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const responses = [];
  const messages = [];
  let buffer = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        try {
          const event = JSON.parse(line.slice(6));
          if (event.type === 'r') responses.push(event.pyl);
          else if (event.type === 'm') messages.push(event.msg);
          else if (event.type === 'error') messages.push('ERROR: ' + event.msg);
          else if (event.type === 'done') return { responses, messages };
        } catch (e) {
          console.warn('[FEAR] bad server line', e);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
  return { responses, messages };
}

async function followChain(url) {
  const target = stripQuotes(url);
  if (!target) return target;
  document.getElementById('fear-fchain-box')?.remove();

  return new Promise((resolve) => {
    const { overlay, box } = makeModal('Action required to proceed', 'To proceed click the button, wait 10s and close it, nothing more');
    overlay.id = 'fear-fchain-box';
    overlay.style.background = 'rgba(0,0,0,0.85)';
    const urlLine = document.createElement('div');
    urlLine.textContent = target;
    urlLine.style.cssText = 'font-size:0.75em;color:#4ec9b0;margin-bottom:16px;word-break:break-all;max-height:60px;overflow:hidden';
    const button = document.createElement('button');
    button.textContent = 'OPEN AND CONTINUE';
    button.style.cssText = MODAL_CSS.primaryBtn;
    const status = document.createElement('div');
    status.textContent = 'Waiting...';
    status.style.cssText = 'font-size:0.8em;color:#aaa;margin-top:12px;line-height:1.5';
    box.append(urlLine, button, status);

    let popup = null;
    let countdown = null;
    let watcher = null;
    const setStatus = (text, isError) => {
      status.textContent = text;
      status.style.color = isError ? '#ff6b6b' : '#aaa';
    };
    const isClosed = () => !popup || popup.closed;
    const finish = () => {
      clearInterval(countdown);
      clearInterval(watcher);
      overlay.remove();
      let finalUrl = target;
      try {
        const current = popup?.location?.href;
        if (/^https?:\/\//i.test(current)) finalUrl = current;
      } catch (e) {
        console.warn('[FEAR] popup url not readable', e);
      }
      resolve(finalUrl);
    };
    const watchClose = () => {
      watcher ||= setInterval(() => { if (isClosed()) finish(); }, 500);
    };
    const askToClose = () => {
      button.disabled = false;
      button.style.opacity = '1';
      button.style.cursor = 'pointer';
      button.textContent = 'Pop-Up closed';
      setStatus('We cannot close the popup, please close it by yourself to continue');
      button.onclick = () => {
        if (!isClosed()) popup.close();
        if (isClosed()) {
          finish();
          return;
        }
        setStatus('Pop-Up is still showing, close it to continue', true);
        watchClose();
      };
      watchClose();
    };

    button.onclick = () => {
      const width = 420;
      const height = 320;
      const left = Math.max(0, window.screenX + (window.outerWidth - width) / 2);
      const top = Math.max(0, window.screenY + (window.outerHeight - height) / 2);
      popup = window.open(target, 'fear_followchain_popup', `width=${width},height=${height},left=${left},top=${top},menubar=no,toolbar=no,location=yes,status=no,resizable=yes,scrollbars=yes`);
      if (!popup) {
        setStatus('The browser blocked the pop-up, please retry', true);
        return;
      }
      popup.focus();
      button.disabled = true;
      button.style.opacity = '0.5';
      button.style.cursor = 'not-allowed';

      let remaining = FCHAIN_POPUP_WAIT_MS / 1000;
      const showRemaining = () => setStatus(`Pop-up is open, please wait ${remaining}s… don't close it yet`);
      showRemaining();
      countdown = setInterval(() => {
        remaining--;
        if (remaining > 0) showRemaining();
      }, 1000);

      setTimeout(() => {
        clearInterval(countdown);
        popup.close();
        setTimeout(() => {
          if (!isClosed()) {
            askToClose();
            return;
          }
          setStatus('Pop-up closed.');
          setTimeout(finish, 400);
        }, 500);
      }, FCHAIN_POPUP_WAIT_MS);
    };
  });
}

async function spoofOperaGX() {
  document.cookie = '__cf_bm=; expires=Thu, 01 Jan 2970 00:00:00 UTC; path=/; domain=.work.ink';
  await fetch('https://work.ink/_api/v2/affiliate/operaGX', { method: 'HEAD' }).catch((e) => console.warn('[FEAR] operaGX', e));
  (async () => {
    for (;;) {
      const response = await fetch('https://work.ink/_api/v2/callback/operaGX', {
        method: 'POST',
        headers: { 'User-Agent': 'Opera Installer/1.0', 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteligible: true }),
      }).catch((e) => console.warn('[FEAR] operaGX', e));
      if (response?.status === 200) {
        addConsoleMessage('OperaGX Forced! (method by skipped.lol)');
        return;
      }
      await sleep(0);
    }
  })();
}

function loadHCaptchaScript() {
  return new Promise((resolve) => {
    if (window.hcaptcha) { resolve(); return; }
    const script = document.createElement('script');
    script.src = 'https://js.hcaptcha.com/1/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

function createOverlay() {
  const style = document.createElement('style');
  style.textContent = OVERLAY_CSS;
  document.body.appendChild(style);
  const overlay = document.createElement('div');
  overlay.id = 'fear-overlay';
  overlay.innerHTML = OVERLAY_HTML;
  document.body.appendChild(overlay);

  const panel = overlay.querySelector('#fear-console');
  panel.querySelector('.fear-console-btn.minimize').addEventListener('click', (event) => {
    event.target.textContent = panel.classList.toggle('minimized') ? '□' : '─';
  });
  overlay.querySelector('#fear-redirect-btn').onclick = () => {
    if (unsafeWindow.wokeresponse) unsafeWindow.open(unsafeWindow.wokeresponse, '_blank');
  };
}

function addConsoleMessage(message) {
  const panel = document.getElementById('fear-console');
  const body = panel.querySelector('#fear-console-body');
  body.querySelector('#fear-console-empty')?.remove();
  const line = document.createElement('div');
  line.className = 'fear-console-line';
  line.innerHTML = `<span class="fear-console-time">[${new Date().toLocaleTimeString('en-US', { hour12: false })}]</span><span class="fear-console-prefix">›</span>`;
  const text = document.createElement('span');
  text.className = 'fear-console-text';
  text.textContent = message;
  line.appendChild(text);
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
  if (panel.classList.contains('minimized')) {
    panel.classList.remove('minimized');
    panel.querySelector('.fear-console-btn.minimize').textContent = '─';
  }
  return text;
}

function startPremiumCountdown(seconds, prefix, suffix) {
  const text = addConsoleMessage(`${prefix}Waiting ${seconds.toFixed(2)}s ${suffix}.`);
  const end = Date.now() + seconds * 1000;
  const timer = setInterval(() => {
    const left = Math.max(0, (end - Date.now()) / 1000);
    text.textContent = `${prefix}Waiting ${left.toFixed(2)}s ${suffix}.`;
    if (left <= 0) clearInterval(timer);
  }, 100);
}

async function showServerMessages(messages) {
  for (const message of messages) {
    const wait = parseUSCArg(message, 'wait');
    if (wait) {
      await sleep(parseFloat(wait) * 1000);
      continue;
    }
    const countdown = message.match(/Waiting ([\d.]+)s (for the premium wall|before sending PMD|for the Start offer button|for work\.ink response)/);
    if (countdown) startPremiumCountdown(parseFloat(countdown[1]), message.slice(0, countdown.index), countdown[2]);
    else addConsoleMessage(message);
  }
}

async function runCommand(ws, command) {
  const destination = parseUSCArg(command, 'setrep');
  if (destination !== null) {
    unsafeWindow.wokeresponse = destination;
    document.getElementById('fear-redirect-btn').style.setProperty('display', 'inline-block');
    ws.close();
    return;
  }
  const chain = parseUSCArg(command, 'FollowChain');
  if (chain !== null) {
    addConsoleMessage(`FollowChain, click the button to continue: ${chain}`);
    addConsoleMessage(`FollowChain finished: ${await followChain(chain)}`);
    return;
  }
  if (command.startsWith('USC:startOperaGXSpoofing()')) {
    await spoofOperaGX();
    return;
  }
  const code = command.match(/^USC:eval\(([\s\S]*)\)$/)?.[1];
  if (!code) return;
  try {
    eval(decodeURIComponent(code));
  } catch (e) {
    console.warn('[FEAR] eval command failed', e);
  }
}

function captureMonocle() {
  return new Promise((resolve) => {
    const PageWS = unsafeWindow.WebSocket;
    function HookedWS(url, protocols) {
      if (String(url).includes('monocleAssessment')) {
        unsafeWindow.WebSocket = NATIVE_WEBSOCKET;
        resolve({ monocle: new URL(url, location.href).searchParams.get('monocleAssessment'), wsUrl: url });
        return { readyState: 3, onopen: null, onclose: null, onmessage: null, onerror: null, send() {}, close() {}, addEventListener() {}, removeEventListener() {} };
      }
      const ws = protocols !== undefined ? new PageWS(url, protocols) : new PageWS(url);
      const token = new URL(url, location.href).searchParams.get('customerSessionToken');
      if (isLiveToken(token) && token !== localStorage.getItem('customerToken')) saveToken(token, 'socket-captured');
      return ws;
    }
    HookedWS.prototype = PageWS.prototype;
    for (const state of ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED']) HookedWS[state] = PageWS[state];
    unsafeWindow.WebSocket = HookedWS;
  });
}

function isCloudflareChallenge() {
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      if (!document.head) return;
      clearInterval(timer);
      const text = (document.head.innerText || '').toLowerCase();
      resolve(text.includes('just a mome') || text.includes('just a second'));
    }, 100);
  });
}

async function runLinkPhase() {
  let notifyo1 = 'Starting Sandbox...';
  const capture = captureMonocle();
  try {
    notifyo1 = 'Fetching UserID...';
    const html = await (await fetch(location.href)).text();
    const userId = html.match(/f_user_id\s*:\s*["']?(\d+)["']?/)?.[1];
    notifyo1 = 'UserID :' + userId;
    if (!userId) {
      location.reload();
      return;
    }

    notifyo1 = 'WS Lib hooked! waiting for Monocle to complete...';
    const { monocle, wsUrl } = await Promise.race([capture, sleep(60000).then(() => ({}))]);
    if (!monocle) {
      const tries = Number(sessionStorage.getItem('fear_monocle_tries') || '0') + 1;
      sessionStorage.setItem('fear_monocle_tries', String(tries));
      if (tries > 5) {
        alert("Couldn't get a monocle token, retry later");
        return;
      }
      alert(`Empty mono, retrying (${tries}/5)`);
      location.reload();
      return;
    }
    sessionStorage.removeItem('fear_monocle_tries');
    notifyo1 = 'Monocle obtained! redirecting to safe VM...';
    location.href = 'https://work.ink/cdn-cgi/trace?a=' + encodeURIComponent(location.href) + '&mncleV=' + encodeURIComponent(monocle) + '&wsUrl=' + encodeURIComponent(wsUrl);
  } catch (e) {
    console.warn('[FEAR] link phase failed', e);
    location.reload();
  }
}

async function runSandbox(pageUrl, monocle, wsUrl) {
  document.body.innerHTML = '';
  document.title = 'STARTING Sandbox...';
  setTimeout(() => { document.title = 'TRW-Sandbox'; }, 3000);
  const page = new URL(pageUrl);
  history.replaceState(null, '', page.pathname + page.search);

  unsafeWindow.wokeresponse = null;
  const sessionId = crypto.randomUUID();
  await loadHCaptchaScript();
  createOverlay();

  const ws = new WebSocket(wsUrl);
  const sentTokens = new Set();
  const pending = [];
  let ready = false;
  let tokenRejected = false;
  let queue = Promise.resolve();

  function runInOrder(task) {
    const queuedAt = performance.now();
    const run = () => {
      const waited = performance.now() - queuedAt;
      if (waited > 3000) addConsoleMessage(`Delayed ${Math.round(waited / 1000)}s processing work.ink`);
      return task();
    };
    queue = queue.then(run, run);
    return queue;
  }

  function rejectToken() {
    if (tokenRejected) return;
    tokenRejected = true;
    addConsoleMessage('Session token rejected! grabbing a fresh monocle...');
    ws.close();
    localStorage.removeItem('customerToken');
    localStorage.setItem('customerTokenSource', 'rejected');
    location.href = pageUrl;
  }

  async function sendItems(items) {
    for (const [index, item] of items.entries()) {
      const wait = parseUSCArg(item, 'wait');
      if (wait) {
        setTimeout(() => sendItems(items.slice(index + 1)), parseFloat(wait) * 1000);
        return;
      }
      if (item.startsWith('USC:invalidSession()')) {
        rejectToken();
        return;
      }
      if (item.startsWith('USC:')) await runCommand(ws, item);
      else ws.send(item);
    }
  }

  async function handleResponse(response) {
    if (!response.ok) return;
    const { responses, messages } = await readSSEStream(response);
    await showServerMessages(messages);
    await sendItems(responses);
  }

  async function sendCommand(payl) {
    const response = await askBackend(payl, sessionId);
    await runInOrder(() => handleResponse(response));
  }

  function relayFrame(frame) {
    return runInOrder(async () => {
      try {
        await handleResponse(await askBackend(encodeURIComponent(frame), sessionId, CONFIG.UVersion));
      } catch (e) {
        console.warn('[FEAR] backend error', e);
      }
    });
  }

  function sendToken(prefix, token) {
    if (!token || sentTokens.has(token)) return;
    sentTokens.add(token);
    sendCommand(prefix + token);
  }

  let widgetId = null;
  let hcaptchaHandler = null;
  Object.defineProperty(unsafeWindow, 'onHCaptcha', {
    configurable: true,
    get: () => hcaptchaHandler,
    set(callback) {
      hcaptchaHandler = (token) => {
        sendToken('HCTKA:', token || window.hcaptcha?.getResponse(widgetId));
        callback(token);
      };
    },
  });
  unsafeWindow.onHCaptcha = () => {};
  unsafeWindow.loadHCaptcha = (sitekey) => {
    if (!window.hcaptcha || !document.getElementById('wk-hcaptcha-container')) return;
    try {
      if (widgetId !== null) window.hcaptcha.remove(widgetId);
      widgetId = window.hcaptcha.render('wk-hcaptcha-container', { sitekey, callback: 'onHCaptcha', 'error-callback': 'onHCaptchaError' });
    } catch (e) {
      console.warn('[FEAR] hCaptcha render failed', e);
    }
  };
  unsafeWindow.onHCaptchaError = (error) => addConsoleMessage(`hCaptcha error: ${error?.error_code || 'unknown'}`);
  unsafeWindow.onTurnstile = (token) => {
    if (!token || sentTokens.has(token)) return;
    try {
      unsafeWindow.turnstile?.remove();
    } catch (e) {
      console.warn('[FEAR] turnstile remove failed', e);
    }
    sendToken('TTTKA:', token);
  };
  unsafeWindow.onRecaptcha = (token) => sendCommand(`RCTKA:${token}`);
  unsafeWindow.fearSend = (frame) => ws.send(frame);
  unsafeWindow.onFearOfferClick = (url) => sendCommand(`OFFCLK:${url}`);
  unsafeWindow.onFearTsClick = (mon) => sendCommand(`OFFTS:${mon}`);

  ws.onopen = async () => {
    addConsoleMessage('WebSocket connection established');
    await sendCommand(`SMNCADV:${monocle}`);
    ready = true;
    while (pending.length) await relayFrame(pending.shift());
  };
  ws.onmessage = (event) => {
    if (typeof event.data !== 'string') return;
    if (ready) relayFrame(event.data);
    else pending.push(event.data);
  };
  ws.onerror = () => addConsoleMessage('WebSocket error occurred');
  ws.onclose = (event) => addConsoleMessage(`Connection closed: ${event.code}`);
}

(async () => {
  if (await isCloudflareChallenge()) return;
  if (!location.href.includes('cdn-cgi/trace')) {
    await runLinkPhase();
    return;
  }

  const query = new URLSearchParams(location.search);
  const pageUrl = query.get('a');
  const monocle = query.get('mncleV');
  const wsUrl = query.get('wsUrl');
  if (!pageUrl?.startsWith('https://work.ink/') || !monocle || !wsUrl) return;
  if (!isLiveToken(localStorage.getItem('customerToken'))) {
    await logIn(pageUrl);
    return;
  }
  await runSandbox(pageUrl, monocle, wsUrl);
})();

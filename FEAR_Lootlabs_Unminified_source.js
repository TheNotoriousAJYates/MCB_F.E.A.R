// ==UserScript==
// @name         F.E.A.R LTL Test
// @namespace    Violentmonkey Scripts
// @match        https://*.*/s?*
// @match        *://nerventualken.com/*
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @version      1.2
// @author       -
// @description  10/11/2025 + captcha iframe on nerventualken origin
// @run-at       document-start
// ==/UserScript==

var xyznigga;
var currentUrid = null;
var currentCat = null;
var currentTid = null;
var captchaSolved = false;
var overlayCreated = false;
var requestCount = 0;
var zIndexInterval = null;
var pendingCaptchaSrc = null;
const gmXhr = typeof GM !== 'undefined' && GM.xmlHttpRequest
    ? GM.xmlHttpRequest.bind(GM)
    : typeof GM_xmlhttpRequest !== 'undefined' ? GM_xmlhttpRequest : null;

function xorDecrypt(b64, keyLen) {
    keyLen = keyLen || 5;
    try {
        const clean = b64.trim().replace(/[^A-Za-z0-9+/=]/g, '');
        const raw = atob(clean);
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        const key = bytes.slice(0, keyLen);
        const cipher = bytes.slice(keyLen);
        const plain = new Uint8Array(cipher.length);
        for (let i = 0; i < cipher.length; i++) plain[i] = cipher[i] ^ key[i % keyLen];
        return new TextDecoder('utf-8').decode(plain).trim();
    } catch (e) {
        console.error('[F.E.A.R] Decrypt Error:', e);
        return b64.trim();
    }
}

function pingParentSolved(urid) {
    try {
        parent.postMessage('ok', '*');
        parent.postMessage({
            solved: true,
            status: 'ok',
            success: true,
            type: 'captcha_solved',
            event: 'captcha_complete',
            urid: urid || ''
        }, '*');
    } catch (e) {}
}

function grabCaptchaUrid() {
    try {
        if (unsafeWindow.URID) return String(unsafeWindow.URID);
    } catch (e) {}
    const html = document.documentElement && document.documentElement.innerHTML || '';
    const m = html.match(/var\s+URID\s*=\s*["']([^"']+)["']/);
    if (m) return m[1];
    return new URLSearchParams(location.search).get('urid') || '';
}

function grabTurnstileAttrs() {
    const el = document.querySelector('.cf-turnstile');
    if (!el) return null;
    return {
        sitekey: el.getAttribute('data-sitekey') || '0x4AAAAAAEO6tvECK-X4VCvq',
        theme: el.getAttribute('data-theme') || 'dark',
        action: el.getAttribute('data-action') || 'unlock',
        cdata: el.getAttribute('data-cdata') || '',
        callback: el.getAttribute('data-callback') || 'onToken',
        expired: el.getAttribute('data-expired-callback') || 'onExpired',
        error: el.getAttribute('data-error-callback') || 'onError',
        timeout: el.getAttribute('data-timeout-callback') || 'onExpired'
    };
}

function bootCaptchaIframe() {
    if (window === window.top) return;

    function stripToTurnstile(attrs, urid) {
        const s = document.createElement('script');
        s.textContent = '(' + function (attrs, urid) {
            var TOKEN = null, SENT = false;
            document.documentElement.style.cssText = 'width:100%;height:100%;';
            document.body.innerHTML = '';
            document.body.style.cssText = 'margin:0;padding:0;background:transparent;display:flex;align-items:center;justify-content:center;width:100%;height:100%;overflow:hidden';
            var wrap = document.createElement('div');
            wrap.id = 'turnstile-container';
            wrap.style.cssText = 'pointer-events:auto;display:flex;justify-content:center;align-items:center;width:100%;max-width:320px;min-height:70px';
            document.body.appendChild(wrap);

            window.onExpired = function () { TOKEN = null; SENT = false; };
            window.onError = function () { TOKEN = null; SENT = false; };
            window.onToken = function (token) {
                TOKEN = token;
                if (!TOKEN || SENT) return;
                SENT = true;
                fetch('/captcha/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ urid: urid, token: TOKEN })
                }).then(function (r) {
                    if (r.ok) {
                        try {
                            parent.postMessage('ok', '*');
                            parent.postMessage({
                                solved: true,
                                status: 'ok',
                                success: true,
                                type: 'captcha_solved',
                                event: 'captcha_complete',
                                urid: urid
                            }, '*');
                        } catch (e) {}
                    } else {
                        SENT = false;
                        TOKEN = null;
                        if (window.turnstile) window.turnstile.reset();
                    }
                }).catch(function () {
                    SENT = false;
                    TOKEN = null;
                });
            };

            function render() {
                if (!window.turnstile || !window.turnstile.render) {
                    setTimeout(render, 50);
                    return;
                }
                wrap.innerHTML = '';
                var opts = {
                    sitekey: attrs.sitekey,
                    theme: attrs.theme,
                    action: attrs.action,
                    callback: window.onToken,
                    'expired-callback': window.onExpired,
                    'error-callback': window.onError,
                    'timeout-callback': window.onExpired
                };
                if (attrs.cdata) opts.cData = attrs.cdata;
                window.turnstile.render(wrap, opts);
            }

            if (window.turnstile && window.turnstile.render) {
                try { window.turnstile.remove(); } catch (e) {}
                render();
            } else {
                var ts = document.createElement('script');
                ts.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
                ts.async = true;
                ts.onload = render;
                document.head.appendChild(ts);
            }
        } + ')(' + JSON.stringify(attrs) + ',' + JSON.stringify(urid) + ')';
        document.documentElement.appendChild(s);
        s.remove();
    }

    function waitPage(n) {
        n = n || 0;
        const attrs = grabTurnstileAttrs();
        const urid = grabCaptchaUrid();
        if (attrs && attrs.sitekey && urid) {
            stripToTurnstile(attrs, urid);
            return;
        }
        if (n > 80) {
            stripToTurnstile(attrs || {
                sitekey: '0x4AAAAAAEO6tvECK-X4VCvq',
                theme: 'dark',
                action: 'unlock',
                cdata: ''
            }, urid || new URLSearchParams(location.search).get('urid') || '');
            return;
        }
        setTimeout(function () { waitPage(n + 1); }, 50);
    }

    if (document.body) waitPage(0);
    else document.addEventListener('DOMContentLoaded', function () { waitPage(0); }, { once: true });
}

if (location.hostname.includes('nerventualken.com') && location.pathname.indexOf('/captcha') !== -1) {
    bootCaptchaIframe();
} else if (!location.hostname.includes('nerventualken.com')) {

(function () {
    'use strict';

    const originalFetch1 = unsafeWindow.fetch;
    unsafeWindow.fetch = async function (input, init = {}) {
        if (typeof input !== 'string' && !(input instanceof Request)) {
            return originalFetch1(input, init);
        }
        const url = input instanceof Request ? input.url : input;
        const method = (init.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
        if (method !== 'POST' || !url.endsWith('/tc')) {
            return originalFetch1(input, init);
        }
        let body = init.body || (input instanceof Request ? await input.clone().text() : null);
        if (!body) {
            return originalFetch1(input, init);
        }
        let modified = false;
        let newBody;
        try {
            const jsonBody = JSON.parse(body);
            if (jsonBody && typeof jsonBody === 'object') {
                if ('max_tasks' in jsonBody) {
                    jsonBody.max_tasks = 1;
                    jsonBody.num_of_tasks = "1";
                    jsonBody.bl = [18, 2, 33, 7, 21, 49];
                    jsonBody.tier_id = "0";
                    jsonBody.taboola_user_sync = "0";
                    modified = true;
                }
                newBody = JSON.stringify(jsonBody);
            }
        } catch (e) {}
        const doFetch = modified
            ? originalFetch1(input instanceof Request ? input : url, {
                ...init,
                body: newBody,
                headers: {
                    ...init.headers,
                    'Content-Type': 'application/json'
                }
            })
            : originalFetch1(input, init);
        const response = await doFetch;
        try {
            const clone = response.clone();
            const text = await clone.text();
            if (text.includes("auto_complete_seconds")) {
                const match = text.match(/auto_complete_seconds["']?\s*:\s*(\d+)/);
                if (match) {
                    const numStr = match[1];
                    if (numStr.length >= 2) {
                        xyznigga = parseInt(numStr.slice(0, numStr.length === 2 ? 1 : 2));
                    } else {
                        xyznigga = parseInt(numStr);
                    }
                    console.log("xyznigga =", xyznigga);
                }
            }
        } catch (e) {}
        return response;
    };
})();

function removeLootlabsCaptchaIframes() {
    const wrap = document.getElementById('fear-captcha-wrap');
    const iframe = document.getElementById('fear-captcha-iframe');
    [iframe, wrap].forEach((el) => {
        if (!el || !el.parentNode) return;
        el.style.transition = 'opacity .25s ease, max-height .3s ease, margin .3s ease';
        el.style.opacity = '0';
        el.style.maxHeight = '0';
        el.style.margin = '0';
        el.style.overflow = 'hidden';
        el.style.pointerEvents = 'none';
        setTimeout(() => el.remove(), 300);
    });
}

function onCaptchaDone() {
    if (captchaSolved) {
        removeLootlabsCaptchaIframes();
        return;
    }
    captchaSolved = true;
    removeLootlabsCaptchaIframes();
    const statusEl = document.getElementById('captcha-status');
    if (statusEl) {
        statusEl.textContent = 'captcha solved';
        statusEl.style.color = '#00ff88';
        statusEl.classList.add('fear-status-ok');
    }
    if (currentUrid) {
        fetch(`https://nerventualken.com/td?ac=captcha&urid=${currentUrid}&=&cat=${currentCat}&tid=${currentTid}`);
    }
}

function bindLootlabsIframeSolvedListener() {
    function onMsg(e) {
        if (!e.origin || !String(e.origin).includes('nerventualken.com')) return;
        const d = e.data;
        console.log('[Lootlabs-Bypass] Message from iframe:', d);
        const solved = d === 'ok' || d === 'solved' || d === true
            || (d && typeof d === 'object' && (
                d.solved === true || d.status === 'ok' || d.success === true
                || d.type === 'captcha_solved' || d.event === 'captcha_complete'
            ));
        if (solved) {
            onCaptchaDone();
            window.removeEventListener('message', onMsg);
            try { unsafeWindow.removeEventListener('message', onMsg); } catch (err) {}
        }
    }
    window.addEventListener('message', onMsg);
    try { unsafeWindow.addEventListener('message', onMsg); } catch (err) {}
}

function mountCaptchaIframe() {
    const wrap = document.getElementById('fear-captcha-wrap');
    if (!wrap) return;
    wrap.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.id = 'fear-captcha-iframe';
    iframe.setAttribute('allow', 'netinfo; publickey-credentials-get *');
    iframe.referrerPolicy = 'no-referrer';
    const urid = currentUrid || '';
    iframe.src = pendingCaptchaSrc || ('https://nerventualken.com/captcha?urid=' + encodeURIComponent(urid));
    wrap.appendChild(iframe);
    const statusEl = document.getElementById('captcha-status');
    if (statusEl) {
        statusEl.textContent = 'complete the captcha to continue...';
        statusEl.style.color = '#ffaa00';
    }
}

function createFEAROverlay(captchaSrc) {
    if (captchaSrc) pendingCaptchaSrc = captchaSrc;
    if (overlayCreated) {
        if (captchaSrc) mountCaptchaIframe();
        return;
    }
    overlayCreated = true;

    const style = document.createElement('style');
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@500;600&display=swap');
        #fear-overlay, #fear-overlay * { box-sizing: border-box; }
        #fear-overlay {
            position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background: #000; color: #fff;
            font-family: "Roboto Mono", "Courier New", monospace;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            z-index: 2147483647; text-align: center; padding: 40px; overflow: auto;
            pointer-events: none;
        }
        #fear-overlay h1 {
            font-size: 5em; margin: 0 0 10px 0; letter-spacing: 8px; color: #0066cc;
        }
        #fear-overlay h2 {
            font-size: 1.4em; margin: 0 0 30px 0; opacity: 0.7; letter-spacing: 2px; font-weight: 400;
        }
        #fear-desc {
            font-size: 1.2em; line-height: 1.8; max-width: 800px; color: #ccc; margin: 0 0 20px 0;
        }
        #fear-count-row { font-size: 1.3em; color: #fff; margin: 0 0 20px 0; font-weight: 600; }
        #wkest-count { color: #fff; }
        #captcha-status { font-size: 1.15em; margin: 10px 0 20px 0; color: #ffaa00; }
        #captcha-status.fear-status-ok { color: #00ff88; }
        #fear-captcha-wrap {
            display: flex; justify-content: center; align-items: center;
            margin: 10px 0 30px 0; width: 100%; min-height: 70px; pointer-events: auto;
        }
        #fear-captcha-iframe {
            width: 320px; height: 120px; border: 0; background: transparent;
            pointer-events: auto; overflow: hidden;
        }
        #fear-redirect-btn {
            margin: 30px auto 0; padding: 16px 48px; font-size: 1.4em; font-weight: 600;
            background: #0066cc; border: none; border-radius: 8px; color: #fff; cursor: pointer;
            transition: background 0.3s ease; display: none; pointer-events: auto;
        }
        #fear-redirect-btn:hover { background: #0052a3; }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'fear-overlay';

    const title = document.createElement('h1');
    title.textContent = 'F.E.A.R';
    overlay.appendChild(title);

    const subtitle = document.createElement('h2');
    subtitle.textContent = 'Forcefully Eliminating Advertising Redirects';
    overlay.appendChild(subtitle);

    const desc = document.createElement('p');
    desc.id = 'fear-desc';
    desc.innerHTML = `Bypassing your loot-links URL client-side to bypass IP-Checks...`;
    overlay.appendChild(desc);

    const countRow = document.createElement('p');
    countRow.id = 'fear-count-row';
    countRow.innerHTML = `TRW-Server requests done : <span id="wkest-count">0/${xyznigga || '?'}</span>`;
    overlay.appendChild(countRow);

    const captchaStatus = document.createElement('p');
    captchaStatus.id = 'captcha-status';
    captchaStatus.textContent = 'loading captcha...';
    overlay.appendChild(captchaStatus);

    const captchaWrap = document.createElement('div');
    captchaWrap.id = 'fear-captcha-wrap';
    overlay.appendChild(captchaWrap);

    const redirectBtn = document.createElement('button');
    redirectBtn.textContent = 'Continue';
    redirectBtn.id = 'fear-redirect-btn';
    redirectBtn.onclick = () => {
        if (unsafeWindow.wokeresponse) {
            unsafeWindow.location.replace(unsafeWindow.wokeresponse);
        }
    };
    overlay.appendChild(redirectBtn);

    document.body.appendChild(overlay);
    bindLootlabsIframeSolvedListener();
    mountCaptchaIframe();

    zIndexInterval = setInterval(() => {
        overlay.style.zIndex = '2147483647';
    }, 500);
}

function updateWKestCount() {
    const counter = document.getElementById('wkest-count');
    if (counter) {
        counter.textContent = `${requestCount}/${xyznigga || '?'}`;
    }
}

function showRedirectButton(url) {
    unsafeWindow.wokeresponse = url;
    const btn = document.getElementById('fear-redirect-btn');
    if (btn) btn.style.display = 'inline-block';
}

console.log("[F.E.A.R]: Started!");

const originalFetch = unsafeWindow.fetch;
unsafeWindow.fetch = async function (...args) {
    const [resource, opts = {}] = args;
    const url = typeof resource === 'string' ? resource : resource.url;
    if (url.includes('/tc')) {
        let bodyParsed = null;
        if (opts.body) {
            try {
                bodyParsed = typeof opts.body === 'string' ? JSON.parse(opts.body) : opts.body;
            } catch (_) {}
        }
        try {
            const response = await originalFetch(...args);
            const data = await response.clone().json();
            console.log("[F.E.A.R]: Intercepted TC!");

            let captchaTask = null;
            let captchaUrl = null;

            if (Array.isArray(data)) {
                captchaTask = data.find(e => e && typeof e.ad_url === 'string' && e.ad_url.includes('nerventualken.com/captcha'));

                if (captchaTask) {
                    console.log('[F.E.A.R]: Found captcha task →', captchaTask);
                    currentUrid = captchaTask.urid || currentUrid;
                    currentCat = captchaTask.task_id || currentCat;
                    captchaUrl = captchaTask.ad_url;
                    if (captchaUrl.startsWith('//')) captchaUrl = 'https:' + captchaUrl;
                    if (!captchaUrl.startsWith('http')) {
                        captchaUrl = 'https://nerventualken.com/captcha?urid=' + captchaTask.urid;
                    }
                } else {
                    console.warn('[F.E.A.R]: No captcha task found in /tc response');
                }
                data.filter(e => typeof e?.postback_url === 'string').forEach(e => {
                    console.log('PBack done for ' + e.postback_url);
                    if (gmXhr) {
                        gmXhr({ url: e.postback_url, method: 'GET' });
                    } else {
                        fetch(e.postback_url).catch(() => {});
                    }
                });
            }

            if (Array.isArray(data) && data.length > 0) {
                const task = captchaTask || data[0];
                const { urid: uid, task_id: cat, action_pixel_url: pixelUrl, session_id: sid } = task;

                currentUrid = uid;
                currentCat = cat;

                const session = sid
                    || bodyParsed?.session
                    || unsafeWindow.p?.SESSION
                    || unsafeWindow.conf_rew?.session
                    || '';

                const scKey = typeof unsafeWindow.KEY !== 'undefined'
                    ? unsafeWindow.KEY
                    : (unsafeWindow.conf_rew?.key || bodyParsed?.rkey || unsafeWindow.p?.KEY || '');

                currentTid = typeof unsafeWindow.TID !== 'undefined'
                    ? unsafeWindow.TID
                    : (unsafeWindow.conf_rew?.cd || bodyParsed?.tid || unsafeWindow.p?.TID || '0');

                if (!captchaUrl) {
                    captchaUrl = 'https://nerventualken.com/captcha?urid=' + encodeURIComponent(currentUrid || '');
                }
                setTimeout(() => { createFEAROverlay(captchaUrl); }, 400);

                data.forEach((t, i) => {
                    if (t.task_id) {
                        fetch(`https://enaightdecipie.com/?event=task_clicked&session_id=${t.task_id}&info=${i + 1}`).catch(() => {});
                    }
                });

                const shard = parseInt(String(uid).slice(-5)) % 3;
                console.log("[F.E.A.R]: Started WS...");
                const wsDoma = typeof unsafeWindow.INCENTIVE_SERVER_DOMAIN !== 'undefined'
                    ? unsafeWindow.INCENTIVE_SERVER_DOMAIN
                    : 'onsultingco.com';
                const beDoma = typeof unsafeWindow.INCENTIVE_SYNCER_DOMAIN !== 'undefined'
                    ? unsafeWindow.INCENTIVE_SYNCER_DOMAIN
                    : 'nismscoldnesfspu.org';
                const isLoot = location.href.includes('loot') ? '1' : '0';

                const wsUrl = `wss://${shard}.${wsDoma}/c?uid=${uid}&cat=${cat}&key=${scKey}&session_id=${session}&is_loot=${isLoot}&tid=${currentTid}`;
                const ws = new WebSocket(wsUrl);

                let pingInterval;
                ws.onopen = () => {
                    pingInterval = setInterval(() => {
                        ws.send('0');
                        requestCount++;
                        updateWKestCount();
                    }, 10000);
                };
                ws.onclose = () => {
                    console.log("ws closed");
                    const el = document.getElementById('wkest-count');
                    if (el) el.textContent = "Done!";
                    clearInterval(pingInterval);
                };
                ws.onerror = () => {
                    console.log("ws error");
                    const el = document.getElementById('wkest-count');
                    if (el) el.textContent = "websocket error! please refresh the page";
                    clearInterval(pingInterval);
                };
                ws.onmessage = (e) => {
                    console.log("[F.E.A.R]: WS Message:", e.data);
                    if (typeof e.data === 'string' && e.data.startsWith('r:')) {
                        const encrypted = e.data.replace(/^r:/, '').trim();
                        const dest = xorDecrypt(encrypted, 5);
                        ws.close();
                        if (dest.startsWith('http')) showRedirectButton(dest);
                    }
                };

                if (navigator.sendBeacon) {
                    navigator.sendBeacon(`https://${shard}.${wsDoma}/st?uid=${uid}&cat=${cat}`);
                }
                if (pixelUrl) {
                    fetch(pixelUrl.startsWith('//') ? 'https:' + pixelUrl : pixelUrl).catch(() => {});
                }
                fetch(`https://${beDoma}/td?ac=auto_complete&urid=${uid}&cat=${cat}&tid=${currentTid}`).catch(() => {});
            } else {
                setTimeout(() => { createFEAROverlay(captchaUrl || undefined); }, 400);
            }
            return response;
        } catch (err) {
            console.error('Bypass error:', err);
            return originalFetch(...args);
        }
    }
    return originalFetch(...args);
};

}

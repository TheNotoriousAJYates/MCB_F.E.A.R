//  ███████╗███████╗    █████╗    ██████╗
//  ██╔════╝██╔════╝   ██╔══██╗   ██╔══██╗
//  █████╗  █████╗     ███████║   ██████╔╝
//  ██╔══╝  ██╔══╝     ██╔══██║   ██╔══██╗
//  ██║██╗  ███████╗██╗██║  ██║██╗██║  ██║
//  ╚═╝╚═╝  ╚══════╝╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝
// Forcefully Eliminating Advertising Redirects
// by iWoozy_Real - OPEN SOURCE - V3.5
// Discord Server : https://trw.lat/ds
// "Un tabaco no hace que un sapo se vuelva un capo y un revólver no hace que un muchacho se haga un macho" - Canserbero

// ==UserScript==
// @name         F.E.A.R. V3.5
// @namespace    A.J Yates

// @version      V3.5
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

// @downloadURL  https://github.com/ajyats/F.E.A.R/blob/main/F.E.A.R.user.js
// @updateURL    https://github.com/ajyats/F.E.A.R/blob/main/F.E.A.R.user.js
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
  UVersion: "V3.5",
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

(function () {
  "use strict";
  const status = document.createElement("div");
  status.className = "offline-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  const statusText = document.createElement("span");
  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "重新检查";
  retry.hidden = true;
  status.append(statusText, retry);
  document.querySelector(".hero").append(status);
  function show(message, allowRetry) {
    statusText.textContent = message;
    retry.hidden = !allowRetry;
    status.dataset.state = allowRetry ? "incomplete" : "normal";
  }
  show("离线资源准备中", false);
  if (!navigator.serviceWorker || !/^https?:$/.test(location.protocol)) {
    show("离线资源不完整，请联网重试", false);
    return;
  }

  function check(worker, repair) {
    return new Promise(function (resolve) {
      if (!worker) return resolve(null);
      const channel = new MessageChannel();
      const timer = setTimeout(function () { channel.port1.close(); resolve(null); }, 30000);
      channel.port1.onmessage = function (event) {
        clearTimeout(timer); channel.port1.close(); resolve(event.data);
      };
      try { worker.postMessage({type:repair ? "OFFLINE_REPAIR" : "OFFLINE_CHECK"}, [channel.port2]); }
      catch (_) { clearTimeout(timer); channel.port1.close(); resolve(null); }
    });
  }

  const notice = document.createElement("div");
  notice.className = "pwa-update-notice";
  notice.hidden = true;
  notice.setAttribute("role", "status");
  notice.setAttribute("aria-live", "polite");
  const label = document.createElement("span");
  label.textContent = "新版本已准备完成，请结束当前查阅后关闭并重新打开。";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "知道了";
  notice.append(label, button);
  document.body.append(notice);

  let registration;

  let watched;
  let sequence = 0;
  async function refresh(repair) {
    const current = ++sequence;
    show("离线资源准备中", false);
    const controller = navigator.serviceWorker.controller;
    const worker = controller || registration?.active;
    const result = await check(worker, repair);
    if (current !== sequence) return;
    if (!result?.complete) show("离线资源不完整，请联网重试", true);
    else if (!controller || navigator.serviceWorker.controller !== controller) show("资源已准备完成，请重新打开手册", false);
    else show("离线资源已就绪", false);
  }
  async function checkWaiting() {
    const waiting = registration.waiting;
    if (!waiting || !navigator.serviceWorker.controller) return;
    const result = await check(waiting, false);
    if (registration.waiting === waiting && result?.complete) notice.hidden = false;
  }
  function watchInstalling() {
    const worker = registration.installing;
    if (!worker || worker === watched) return;
    watched = worker;
    worker.addEventListener("statechange", function () {
      if (worker.state === "installed") { checkWaiting(); if (!navigator.serviceWorker.controller) refresh(false); }
      if (worker.state === "activated") refresh(false);
      if (worker.state === "redundant" && !navigator.serviceWorker.controller) show("离线资源不完整，请联网重试", true);
    });
  }
  button.addEventListener("click", function () {
    if (!registration || !registration.waiting) return;
    notice.hidden = true;
  });
  retry.addEventListener("click", async function () {
    if (navigator.serviceWorker.controller || registration?.active) return refresh(true);
    show("离线资源准备中", false);
    try {
      registration = await navigator.serviceWorker.register("./service-worker.js", {scope:"./"});
      await registration.update();
      watchInstalling();
      if (registration.active) refresh(false);
      else if (!registration.installing) show("离线资源不完整，请联网重试", true);
    } catch (_) { show("离线资源不完整，请联网重试", true); }
  });
  navigator.serviceWorker.addEventListener("controllerchange", function () { refresh(false); });
  navigator.serviceWorker.register("./service-worker.js", { scope: "./" }).then(function (result) {
    registration = result;
    registration.addEventListener("updatefound", watchInstalling);
    watchInstalling();
    checkWaiting();
    if (navigator.serviceWorker.controller || registration.active) refresh(false);
    if (navigator.onLine !== false) registration.update().catch(function () {});
  }).catch(function () { show("离线资源不完整，请联网重试", true); });
  window.addEventListener("online", function () {
    if (registration) registration.update().catch(function () {});
    if (navigator.serviceWorker.controller) refresh(false);
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && registration && navigator.serviceWorker.controller) refresh(false);
  });
})();

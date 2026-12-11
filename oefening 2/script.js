let bodyEl = document.querySelector("body");
let pEl = document.createElement("h1");
Notification.requestPermission((userPermission) => {
  if (userPermission === "granted") {
    let pEl = document.createElement("h1");
    pEl.textContent = "Notificaties staan aan!";
    bodyEl.insertAdjacentElement("afterbegin", pEl);
    new Notification("HALLO");
  } else {
    pEl.textContent = "Notificaties staan uit";
    bodyEl.insertAdjacentElement("afterbegin", pEl);
  }
});

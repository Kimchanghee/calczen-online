// Meta 픽셀(광고 측정) — 페이지뷰 1회 + 제휴 링크 클릭 1건.
// 픽셀 ID가 비어 있거나 형식이 틀리면 아무 요청도 보내지 않는다.
// 이 파일은 여러 사이트가 함께 쓰는 사본이다. 고칠 때는 사본을 모두 같이 고친다.
(function () {
  var PIXEL_ID = "1804875350598863";
  if (!/^\d{6,20}$/.test(PIXEL_ID)) return;
  if (window.fbq) return;

  // EU·영국·스위스는 사이트의 GA 동의 기본값(거부)과 맞춰 픽셀도 켜지 않는다.
  try {
    var tz = String((Intl.DateTimeFormat().resolvedOptions() || {}).timeZone || "");
    if (tz.indexOf("Europe/") === 0 || tz === "Atlantic/Canary" || tz === "Atlantic/Madeira" || tz === "Atlantic/Faroe") return;
  } catch (e) {}

  var fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
    else fbq.queue.push(arguments);
  };
  window.fbq = fbq;
  window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.insertBefore(script, document.head.firstChild);

  fbq("init", PIXEL_ID);
  fbq("track", "PageView");

  // 제휴 링크 클릭: 쿠팡 파트너스·아마존 어소시에이트로 나가는 클릭만 센다.
  function affiliateType(host) {
    host = String(host || "").toLowerCase();
    if (/(^|\.)coupang\.com$/.test(host)) return "coupang";
    if (/(^|\.)amzn\.to$/.test(host) || /(^|\.)amazon\.(com|co\.uk|de|fr|it|es|nl|se|pl|ca|com\.au|com\.br|com\.mx|co\.jp|in|sg|ae|sa|eg|com\.tr)$/.test(host)) return "amazon";
    return "";
  }

  document.addEventListener("click", function (event) {
    var node = event.target;
    while (node && node.tagName !== "A") node = node.parentElement;
    if (!node || !node.href) return;
    var url;
    try { url = new URL(node.href); } catch (e) { return; }
    var type = affiliateType(url.hostname);
    if (!type) return;
    try {
      fbq("trackCustom", "OutboundClick", {
        affiliate_type: type,
        url: url.href,
        content_name: document.title
      });
    } catch (e) {}
  }, true);
})();

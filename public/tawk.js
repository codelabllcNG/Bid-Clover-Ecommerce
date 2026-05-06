(function () {
  function init() {
    // Inject the styles
    const style = document.createElement("style");
    style.innerHTML = `
      .chat-frame {
        position: fixed;
        bottom: 20px;
        right: 20px;
        height: 60px;
        width: 60px;
        border: none;
        border-radius: 10px;
        overflow: hidden;
        z-index: 2147483646;
        transition: all 0.3s ease;
      }
    `;
    document.head.appendChild(style);

    // Create iframe
    const iframe = document.createElement("iframe");
    iframe.id = "ava-iframe";
    iframe.src =
      "https://avasystems.ai/chats/bdb1c9e0-346d-473d-8f88-c3506f00a126";
    iframe.title = "Chat Interface";
    iframe.className = "chat-frame";
    document.body.appendChild(iframe);

    // Function to resize iframe
    function resizeIframe(height, width) {
      if (iframe) {
        iframe.style.height =
          typeof height === "number" ? height + "px" : height;
        iframe.style.width = typeof width === "number" ? width + "px" : width;

        const isMobile = window.innerWidth <= 768;
        if (isMobile && (height === "100%" || height === "100vh")) {
          iframe.style.bottom = "0px";
          iframe.style.right = "0px";
          iframe.style.borderRadius = "0px";
        } else {
          iframe.style.bottom = "20px";
          iframe.style.right = "20px";
          iframe.style.borderRadius = "10px";
        }
      }
    }

    // Check storage for initial state
    const isOpen = localStorage.getItem("ava_widget_open") === "true";
    if (isOpen) {
      const isMobile = window.innerWidth <= 768;
      resizeIframe(isMobile ? "100%" : 500, isMobile ? "100%" : 400);
    }

    window.addEventListener("message", function (event) {
      if (
        event.data &&
        (event.data.type === "AVA_RESIZE" ||
          (event.data.height && event.data.width))
      ) {
        resizeIframe(event.data.height, event.data.width);
      }

      if (event.data && event.data.type === "AVA_HANDSHAKE_REQUEST") {
        var iframeEl = document.getElementById("ava-iframe");
        var currentIsOpen = localStorage.getItem("ava_widget_open") === "true";
        iframeEl.contentWindow.postMessage(
          { parentUrl: window.location.href, isOpen: currentIsOpen },
          "*",
        );
      }

      if (event.data && event.data.type === "AVA_STATE_UPDATE") {
        if (event.data.isOpen !== undefined) {
          localStorage.setItem("ava_widget_open", event.data.isOpen);
        }
      }
    });

    // SPA URL Change Detection
    function notifyUrlChange() {
      if (iframe && iframe.contentWindow) {
        var parentUrl = window.location.href;
        iframe.contentWindow.postMessage(
          { parentUrl: parentUrl, type: "AVA_URL_CHANGE" },
          "*",
        );
      }
    }

    (function (history) {
      var pushState = history.pushState;
      history.pushState = function (state) {
        var result = pushState.apply(history, arguments);
        notifyUrlChange();
        return result;
      };

      var replaceState = history.replaceState;
      history.replaceState = function (state) {
        var result = replaceState.apply(history, arguments);
        notifyUrlChange();
        return result;
      };
    })(window.history);

    window.addEventListener("popstate", function () {
      notifyUrlChange();
    });

    iframe.onload = function () {
      setTimeout(function () {
        var currentIsOpen = localStorage.getItem("ava_widget_open") === "true";
        iframe.contentWindow.postMessage(
          { parentUrl: window.location.href, isOpen: currentIsOpen },
          "https://avasystems.ai",
        );
      }, 500);
    };
  }

  // Wait for DOM to be ready before injecting elements
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

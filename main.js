/* Technological Optimism conference website: page scripts.
   Navigation highlighting while scrolling is handled by Bootstrap's scrollspy (data-spy on <body>). */
(function () {
    "use strict";

    // Programme: switch between the three conference days
    function initDayTabs() {
        var tabs = document.querySelectorAll(".day-tab");
        Array.prototype.forEach.call(tabs, function (tab) {
            tab.addEventListener("click", function () {
                Array.prototype.forEach.call(tabs, function (other) {
                    var active = other === tab;
                    var panel = document.getElementById(other.getAttribute("data-target"));
                    if (panel) {
                        panel.style.display = active ? "" : "none";
                    }
                    other.classList.toggle("button-round-dimgray", active);
                    other.classList.toggle("button-round-empty-dimgray", !active);
                    other.setAttribute("aria-pressed", active ? "true" : "false");
                });
            });
        });
    }

    // Venue: load the Google map only after the visitor asks for it (two-click solution)
    function initMapConsent() {
        var placeholder = document.getElementById("map-consent");
        var button = document.getElementById("load-map");
        if (!placeholder || !button) {
            return;
        }
        button.addEventListener("click", function () {
            var wrapper = document.createElement("div");
            var iframe = document.createElement("iframe");
            wrapper.className = "google-map";
            iframe.src = placeholder.getAttribute("data-src");
            iframe.title = "Map: Leibniz Institute of European History, Mainz";
            iframe.loading = "lazy";
            iframe.referrerPolicy = "no-referrer-when-downgrade";
            iframe.setAttribute("allowfullscreen", "");
            iframe.style.border = "0";
            wrapper.appendChild(iframe);
            placeholder.parentNode.replaceChild(wrapper, placeholder);
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initDayTabs();
        initMapConsent();
    });
})();

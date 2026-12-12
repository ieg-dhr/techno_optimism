/* Technological Optimism conference website: page scripts. */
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

    // Navigation: highlight the current section as soon as its heading is in the upper part of the window
    // (Bootstrap scrollspy; the offset is a third of the window height instead of a fixed 70 px)
    function initScrollSpy() {
        if (!window.jQuery || !jQuery.fn.scrollspy) {
            return;
        }
        var $body = jQuery(document.body);
        function spyOffset() {
            return Math.round(window.innerHeight / 3);
        }
        $body.scrollspy({ target: "#bs-example-navbar-collapse-1", offset: spyOffset() });
        jQuery(window).on("resize", function () {
            var spy = $body.data("bs.scrollspy");
            if (spy) {
                spy.options.offset = spyOffset();
                spy.refresh();
                spy.process();
            }
        });
    }

    // Mobile navigation: close the menu after a menu item has been tapped
    function initMobileMenu() {
        if (!window.jQuery || !jQuery.fn.collapse) {
            return;
        }
        var $menu = jQuery("#bs-example-navbar-collapse-1");
        $menu.on("click", "a", function () {
            if ($menu.hasClass("in")) {
                $menu.collapse("hide");
            }
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initDayTabs();
        initMapConsent();
        initScrollSpy();
        initMobileMenu();
    });
})();

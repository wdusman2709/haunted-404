
/* ==========================================
   HAUNTED FLIGHT 404
   Member 2 - JavaScript Interactions
   ========================================== */

(() => {
    "use strict";

    console.log("Haunted Flight 404 loaded!");

    // ==========================================
    // ELEMENT REFERENCES
    // ==========================================

    const dialogue = document.querySelector("#say");
    const liveRegion = document.querySelector("#live");
    const stage = document.querySelector("#stage");

    // ==========================================
    // HAUNTED MESSAGES
    // ==========================================

    const warnings = [
        "IT WAS BEHIND YOU.",
        "DON'T LOOK BACK.",
        "SEAT 4C IS EMPTY NOW.",
        "IT FOLLOWED YOU IN.",
        "SOMEONE IS WALKING THROUGH THE CABIN.",
        "THE FLIGHT HAS NO DESTINATION."
    ];

    const transmissions = [
        "MAYDAY... MAYDAY... WE ARE NOT ALONE.",
        "THIS IS NOT THE FLIGHT YOU BOARDED.",
        "THE PILOT HAS BEEN MISSING FOR HOURS.",
        "DO NOT OPEN THE EMERGENCY EXIT.",
        "SOMEONE ELSE IS CONTROLLING THIS PLANE."
    ];

    // ==========================================
    // DISPLAY HAUNTED MESSAGE
    // ==========================================

    function showHauntedMessage(message) {
        if (dialogue) {
            dialogue.textContent = message;
        }

        if (liveRegion) {
            liveRegion.textContent = message;
        }
    }

    // ==========================================
    // RANDOM MESSAGE
    // ==========================================

    function randomMessage(messages) {
        const index = Math.floor(
            Math.random() * messages.length
        );

        return messages[index];
    }

    // ==========================================
    // SCREEN GLITCH EFFECT
    // ==========================================

    function triggerScreenGlitch() {
        if (!stage) return;

        stage.classList.remove("gl");
        void stage.offsetWidth;
        stage.classList.add("gl");
    }

    // ==========================================
    // EMERGENCY SIGNAL
    // ==========================================

    function triggerEmergencySignal() {
        showHauntedMessage(
            "EMERGENCY TRANSMISSION: SOMETHING IS INSIDE THE CABIN."
        );

        triggerScreenGlitch();
    }

    // ==========================================
    // KEYBOARD INTERACTIONS
    // ==========================================

    document.addEventListener("keydown", function(event) {

        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA" ||
            event.target.isContentEditable
        ) {
            return;
        }

        const key = event.key.toLowerCase();

        if (key === "g") {
            showHauntedMessage(
                "DON'T TRUST THE EMPTY SEAT BEHIND YOU."
            );
        }

        else if (key === "h") {
            showHauntedMessage(
                "PASSENGER 4C WAS NEVER ON THE BOARDING LIST."
            );
        }

        else if (key === "j") {
            showHauntedMessage(randomMessage(warnings));
        }

        else if (key === "k") {
            showHauntedMessage(randomMessage(transmissions));
        }

        else if (key === "e") {
            triggerEmergencySignal();
        }

    });

    // ==========================================
    // EMERGENCY SIGNAL BUTTON
    // ==========================================

    const emergencyButton = document.createElement("button");

    emergencyButton.textContent = "⚠ EMERGENCY SIGNAL";
    emergencyButton.id = "emergencySignal";

    emergencyButton.style.cssText = `
        position: fixed;
        bottom: 65px;
        right: 20px;
        z-index: 9999;
        padding: 12px 18px;
        background: #650000;
        color: white;
        border: 1px solid #ff3333;
        border-radius: 6px;
        font-family: monospace;
        font-weight: bold;
        cursor: pointer;
        letter-spacing: 1px;
        box-shadow: 0 0 12px rgba(255, 0, 0, 0.4);
    `;

    emergencyButton.addEventListener(
        "click",
        triggerEmergencySignal
    );

    document.body.appendChild(emergencyButton);

})();

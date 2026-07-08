let input = document.querySelector(".input");
let keys = document.querySelectorAll(".key");

let capsLock = false;
let shift = false;

// Page load hote hi letters lowercase
keys.forEach(function (btn) {

    let text = btn.innerText;

    if (text.length === 1 && /[a-zA-Z]/.test(text)) {
        btn.innerText = text.toLowerCase();
    }

});

function updateKeyboard() {

    keys.forEach(function (btn) {

        let text = btn.innerText;

        if (text.length === 1 && /[a-zA-Z]/.test(text)) {

            if (capsLock || shift) {
                btn.innerText = text.toUpperCase();
            } else {
                btn.innerText = text.toLowerCase();
            }

        }

    });

}

keys.forEach(function (key) {

    key.addEventListener("click", function () {

        let value = this.innerText;

        // Backspace
        if (value === "Backspace") {
            input.value = input.value.slice(0, -1);
        }

        // Space
        else if (this.classList.contains("space")) {
            input.value += " ";
        }

        // Enter
        else if (value === "Enter") {
            input.value += "\n";
        }

        // Tab
        else if (value === "Tab") {
            input.value += "    ";
        }

        // Caps Lock
        else if (value === "Caps") {

            capsLock = !capsLock;
            updateKeyboard();

        }

        // Shift
        else if (value === "Shift") {

            shift = true;
            updateKeyboard();

        }

        // Ignore Keys
        else if (
            value === "Ctrl" ||
            value === "Alt" ||
            value === "Fn" ||
            value === "Win" ||
            value === "Menu" ||
            value === "Esc" ||
            value.startsWith("F")
        ) {
            // Kuch nahi karega
        }

        // Normal Keys
        else {

            input.value += value;

            // Shift sirf ek key ke baad OFF ho jayega
            if (shift) {
                shift = false;
                updateKeyboard();
            }

        }

        // Button Press Effect
        this.classList.add("active");

        setTimeout(() => {
            this.classList.remove("active");
        }, 150);

    });

});
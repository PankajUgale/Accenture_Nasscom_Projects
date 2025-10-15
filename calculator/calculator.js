let display = document.getElementById('display');
let current = '';
let memoryValue = 0;

function press(key) {
    current += key;
    display.value = current;
}

function clearDisplay() {
    current = '';
    display.value = '';
}

function backspace() {
    current = current.slice(0, -1);
    display.value = current;
}



function memory(action) {
    switch (action) {
        case 'MC':
            memoryValue = 0;
            break;
        case 'MR':
            current += memoryValue.toString();
            display.value = current;
            break;
        case 'M+':
            try {
                memoryValue += Number(eval(current));
            } catch { }
            break;
        case 'M-':
            try {
                memoryValue -= Number(eval(current));
            } catch { }
            break;
    }
}

function calculate() {
    try {
        let expr = current.replace(/÷/g, '/').replace(/×/g, '*').replace(/−/g, '-');

        // ✅ Handle percentage like real calculators
        if (expr.includes('%')) {
            let match = expr.match(/(.+?)([+\-*/])(\d+)%$/);

            if (match) {
                let base = eval(match[1]);
                let operator = match[2];
                let percentVal = parseFloat(match[3]);
                let result;

                switch (operator) {
                    case '+':
                        result = base + (base * percentVal / 100);
                        break;
                    case '-':
                        result = base - (base * percentVal / 100);
                        break;
                    case '*':
                        result = base * (percentVal / 100);
                        break;
                    case '/':
                        result = base / (percentVal / 100);
                        break;
                }

                current = result.toString();
                display.value = current;
                return;
            } else if (expr.endsWith('%')) {
                // If it's like "100%"
                let num = parseFloat(expr.slice(0, -1));
                current = (num / 100).toString();
                display.value = current;
                return;
            }
        }

        // Default evaluation if no percentage
        current = eval(expr).toString();
        display.value = current;
    } catch {
        display.value = 'Error';
        current = '';
    }
}

// ✅ Keyboard support
window.addEventListener('keydown', function (e) {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')', '%'].includes(e.key)) {
        press(e.key);
    } else if (e.key === 'Enter') {
        calculate();
    } else if (e.key === 'Backspace') {
        backspace();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});

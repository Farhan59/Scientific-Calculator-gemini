const keypad = document.getElementById('keypad');
const inputDisplay = document.getElementById('display-input');
const resultDisplay = document.getElementById('display-result');

let currentInput = "";
let lastResult = "0"; 
let shouldReset = false;
let isShift = false;
let isAlpha = false;

// Button configuration
const buttons = [
    { label: 'SHIFT', color: 'btn-black', shift: '', alpha: '', cmd: 'shift' },
    { label: 'ALPHA', color: 'btn-black', shift: '', alpha: '', cmd: 'alpha' },
    { label: 'MENU', color: 'btn-black', shift: 'SET', alpha: '', cmd: 'menu' },
    { label: 'ON', color: 'btn-black', shift: '', alpha: '', cmd: 'on' },
    { label: 'OPTN', color: 'btn-black', shift: 'QR', alpha: '', cmd: 'optn' },
    
    { label: 'sin', color: 'btn-black', shift: 'asin', alpha: 'D', cmd: 'sin(' },
    { label: 'cos', color: 'btn-black', shift: 'acos', alpha: 'E', cmd: 'cos(' },
    { label: 'tan', color: 'btn-black', shift: 'atan', alpha: 'F', cmd: 'tan(' },
    { label: 'log', color: 'btn-black', shift: '10^x', alpha: '', cmd: 'log10(' },
    { label: 'ln', color: 'btn-black', shift: 'e^x', alpha: '', cmd: 'log(' },

    { label: '7', color: 'btn-white', shift: 'CONST', alpha: '', cmd: '7' },
    { label: '8', color: 'btn-white', shift: 'CONV', alpha: '', cmd: '8' },
    { label: '9', color: 'btn-white', shift: 'CLR', alpha: '', cmd: '9' },
    { label: 'DEL', color: 'bg-orange-600 text-white', shift: 'INS', alpha: '', cmd: 'del' },
    { label: 'AC', color: 'bg-orange-600 text-white', shift: 'OFF', alpha: '', cmd: 'ac' },

    { label: '4', color: 'btn-white', shift: 'm', alpha: '', cmd: '4' },
    { label: '5', color: 'btn-white', shift: 'n', alpha: 'y', cmd: '5' },
    { label: '6', color: 'btn-white', shift: 'p', alpha: 'z', cmd: '6' },
    { label: '×', color: 'btn-white', shift: 'base', alpha: '', cmd: '*' },
    { label: '÷', color: 'btn-white', shift: 'reg', alpha: '', cmd: '/' },

    { label: '1', color: 'btn-white', shift: 'stat', alpha: '', cmd: '1' },
    { label: '2', color: 'btn-white', shift: 'dist', alpha: '', cmd: '2' },
    { label: '3', color: 'btn-white', shift: 'table', alpha: '', cmd: '3' },
    { label: '+', color: 'btn-white', shift: 'pol', alpha: '', cmd: '+' },
    { label: '-', color: 'btn-white', shift: 'rec', alpha: '', cmd: '-' },

    { label: '0', color: 'btn-white', shift: 'rnd', alpha: '', cmd: '0' },
    { label: '.', color: 'btn-white', shift: 'Ran#', alpha: '', cmd: '.' },
    { label: 'x10ˣ', color: 'btn-white', shift: 'π', alpha: 'e', cmd: '*10^' },
    { label: 'Ans', color: 'btn-white', shift: 'DRG', alpha: '', cmd: 'ans' },
    { label: '=', color: 'btn-white', shift: '%', alpha: '', cmd: 'calc' },
];

function initKeypad() {
    keypad.innerHTML = ""; // Clear existing
    buttons.forEach(btn => {
        const container = document.createElement('div');
        container.className = 'btn-container';
        container.setAttribute('data-shift', btn.shift);
        container.setAttribute('data-alpha', btn.alpha);

        const button = document.createElement('button');
        button.className = `calc-btn w-full ${btn.color}`;
        button.innerText = btn.label;
        button.onclick = () => handlePress(btn.cmd);
        
        container.appendChild(button);
        keypad.appendChild(container);
    });
}

function handlePress(cmd) {
    if (cmd === 'shift') {
        isShift = !isShift;
        document.getElementById('shift-ind').style.opacity = isShift ? "1" : "0";
        return;
    }
    if (cmd === 'alpha') {
        isAlpha = !isAlpha;
        document.getElementById('alpha-ind').style.opacity = isAlpha ? "1" : "0";
        return;
    }

    if (cmd === 'ac') {
        currentInput = "";
        resultDisplay.innerText = "";
        shouldReset = false;
    } 
    else if (cmd === 'del') {
        currentInput = currentInput.slice(0, -1);
    } 
    else if (cmd === 'ans') {
        if (shouldReset) {
            currentInput = "Ans";
            shouldReset = false;
        } else {
            currentInput += "Ans";
        }
    }
    else if (cmd === 'calc') {
        try {
            let expression = currentInput.replace(/Ans/g, `(${lastResult})`);
            // Clean up visual operators for math engine
            expression = expression.replace(/×/g, '*').replace(/÷/g, '/');
            
            const res = math.evaluate(expression);
            lastResult = res.toString();
            resultDisplay.innerText = lastResult;
            shouldReset = true; 
        } catch (e) {
            resultDisplay.innerText = "Syntax ERROR";
            shouldReset = true;
        }
    } 
    else {
        const isOperator = ['+', '-', '*', '/', '^'].includes(cmd);

        if (shouldReset) {
            if (isOperator) {
                currentInput = "Ans" + cmd;
            } else {
                currentInput = cmd;
            }
            shouldReset = false;
        } else {
            currentInput += cmd;
        }
    }

    inputDisplay.innerText = currentInput || "0";
    
    // Reset Modifiers
    isShift = false;
    isAlpha = false;
    document.getElementById('shift-ind').style.opacity = "0";
    document.getElementById('alpha-ind').style.opacity = "0";
}

// CRITICAL: This line must be at the bottom to build the buttons!
initKeypad();
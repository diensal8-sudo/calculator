//simple Calculator logic
let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let string = '';
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == 'AC') string = '';
        else if (e.target.innerHTML == 'DEL') string = string.slice(0, -1);
        else if (e.target.innerHTML == '=') {
            try {
                string = eval(string);
            } catch {
                string = 'Error';
            }   
        } else {
            string += e.target.innerHTML;
        }
        display.innerHTML = string || '0';
    });
});
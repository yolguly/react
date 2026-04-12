const button = document.createElement('button');
button.textContent = 'Click Me';
button.style.padding = '10px 20px';
button.style.fontSize = '1rem';
button.style.backgroundColor = 'black';
button.style.border = 'none';
button.style.borderRadius = '15px';
button.style.cursor = 'pointer';
button.style.marginTop = '1rem';

button.addEventListener('click', () => {
  alert('Button Clicked!');
});


const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);

root.render(
    React.createElement('div', null,
        React.createElement('h1', null, 'Hello, word! 👋'),
        React.createElement('div', { className: 'material-input' },
            React.createElement('div', { className: 'material-input-wrapper' },
                React.createElement('input', { type: 'text', placeholder: 'Enter your username' }),
                React.createElement('label', null, 'Username')
            )
        ),
        React.createElement('h1', null, 'Bular Kimay!')
    )
);

React.createElement('h3', null, 'Well Done AMAN!')

const appDiv = document.getElementById('root');
appDiv.appendChild(button);
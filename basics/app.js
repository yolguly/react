const { useState } = React;

function HelloWorld() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Hello World! 👋</h1>
            <p>Welcome to React</p>
            <p>Button clicks: {count}</p>
            <button 
                onClick={() => setCount(count + 1)}
                style={{
                    padding: '10px 20px',
                    fontSize: '1rem',
                    backgroundColor: 'black',
                    color: 'white',
                    border: 'none',
                    borderRadius: '15px',
                    cursor: 'pointer',
                    marginTop: '1rem'
                }}
            >
                Click me
            </button>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HelloWorld />);

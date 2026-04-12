const inp = document.querySelector('#input_id');
inp.addEventListener('input', (event) => {
    let calc = parseInt(event.target.value) * 2;
    console.log(calc);
});
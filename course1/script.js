document.addEventListener('DOMContentLoaded', () => {
    const inp = document.getElementById('input_id');
    alert(`aman: ${inp.value}`);
    inp.addEventListener('blur', (event) => {
        let calc = parseInt(event.target.value) * 2;
        document.querySelector('#label_id').textContent = `Username: ${calc}`;
    });
});
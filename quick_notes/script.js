const savedNotice = document.getElementById('savedNotice');
const noteArea = document.getElementById('noteArea');

savedNotice.style.opacity = '0';

noteArea.value = localStorage.getItem('quickNote') || '';

let saveTimer;

noteArea.addEventListener('input', function () {
    localStorage.setItem('quickNote', noteArea.value);

    savedNotice.style.opacity = '1';

    clearTimeout(saveTimer);

    saveTimer = setTimeout(function () {
        savedNotice.style.opacity = '0';
    }, 1500);
});
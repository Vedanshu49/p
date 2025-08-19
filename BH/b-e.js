document.getElementById('revealMessageButton').addEventListener('click', function() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');

    page1.classList.add('hidden');
    page2.classList.remove('hidden');
});

document.getElementById('nextButton').addEventListener('click', function() {
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');

    page2.classList.add('hidden');
    page3.classList.remove('hidden');
});

document.getElementById('yesButton').addEventListener('click', function() {
    const page3 = document.getElementById('page3');
    const page4 = document.getElementById('page4');

    page3.classList.add('hidden');
    page4.classList.remove('hidden');
});

document.getElementById('noButton').addEventListener('click', function() {
    const page3 = document.getElementById('page3');
    const page5 = document.getElementById('page5');

    page3.classList.add('hidden');
    page5.classList.remove('hidden');
});

document.getElementById('yesButtonAgain').addEventListener('click', function() {
    const page5 = document.getElementById('page5');
    const page4 = document.getElementById('page4');

    page5.classList.add('hidden');
    page4.classList.remove('hidden');
});

document.getElementById('noButtonAgain').addEventListener('click', function() {
    const page5 = document.getElementById('page5');
    const page3 = document.getElementById('page3');

    page5.classList.add('hidden');
    page3.classList.remove('hidden');
});


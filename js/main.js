const jokes = document.querySelectorAll('.joke-card');
const nextBtn = document.getElementById('next-joke');
let current = 0;

// Показати перший анекдот
jokes.forEach((j, i) => { j.style.display = i === 0 ? 'block' : 'none'; });

// Перемикання анекдотів
nextBtn.addEventListener('click', () => {
  jokes[current].style.display = 'none';
  current = (current + 1) % jokes.length;
  jokes[current].style.display = 'block';
});
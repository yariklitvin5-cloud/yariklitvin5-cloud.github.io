// Подбор расширения: пробуем по очереди, пока картинка не загрузится
const exts = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'JPG', 'PNG', 'JPEG'];

document.querySelectorAll('img[data-img]').forEach((img) => {
  const name = img.dataset.img;
  let i = 0;

  img.onerror = () => {
    i++;
    if (i < exts.length) {
      img.src = name + '.' + exts[i];
    } else {
      img.onerror = null;
      console.warn('Не найден файл: ' + name);
    }
  };

  img.src = name + '.' + exts[0];
});

// Появление блоков при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
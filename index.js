// index.js
document.addEventListener('DOMContentLoaded', () => {
  console.log('Page loaded and ready!');

  const heading = document.querySelector('h1');
  if (heading) {
    heading.textContent = 'Hello from index.js!';
  }
});

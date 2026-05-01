// Button Hover Feedback
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mouseover', () => {
    btn.style.opacity = "0.9";
  });

  btn.addEventListener('mouseout', () => {
    btn.style.opacity = "1";
  });
});
function selectMethod(element, type) {
  // remove active from all
  document.querySelectorAll('.method').forEach(m => m.classList.remove('active'));

  // add active to clicked
  element.classList.add('active');

  const cardSection = document.getElementById('cardSection');

  // show only if card
  if (type === 'card') {
    cardSection.style.display = 'block';
  } else {
    cardSection.style.display = 'none';
  }
}

// hide card at start
window.onload = function () {
  document.getElementById('cardSection').style.display = 'none';
};
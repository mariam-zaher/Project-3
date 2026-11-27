const nameInput = document.getElementById('fullName');
const nameDropdown = document.getElementById('nameDropdown');
const emailInput = document.getElementById('emailAddress');
const emailDropdown = document.getElementById('emailDropdown');
nameInput.addEventListener('focus', () => {
  nameDropdown.classList.remove('hidden');
});
nameDropdown.addEventListener('click', (e) => {
  const item = e.target.closest('div.cursor-pointer');
  if (item && !item.textContent.includes('Manage')) {
    nameInput.value = item.querySelector('span').textContent;
    nameDropdown.classList.add('hidden');
  }
});
emailInput.addEventListener('focus', () => {
  emailDropdown.classList.remove('hidden');
});
emailDropdown.addEventListener('click', (e) => {
  const item = e.target.closest('div.cursor-pointer');
  if (item && !item.textContent.includes('Manage')) {
    emailInput.value = item.querySelector('span').textContent;
    emailDropdown.classList.add('hidden');
  }
});
document.addEventListener('click', (e) => {
  if (!nameInput.contains(e.target) && !nameDropdown.contains(e.target)) {
    nameDropdown.classList.add('hidden');
  }
  if (!emailInput.contains(e.target) && !emailDropdown.contains(e.target)) {
    emailDropdown.classList.add('hidden');
  }
});
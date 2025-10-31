document.getElementById('year').textContent = new Date().getFullYear();
function send(e){
  e.preventDefault();
  const name = document.getElementById('name').value || 'Friend';
  alert('Thanks, ' + name + '! This demo does not send messages. To receive submissions, connect a form service or server.');
  document.getElementById('contactForm').reset();
}

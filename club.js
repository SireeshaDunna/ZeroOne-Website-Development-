const statusMessage = document.querySelector('[role="status"]');
const signIn = document.querySelector('#signin');
if (signIn) {
  const password = document.querySelector('#password');
  document.querySelector('#show').addEventListener('change', event => {
    password.type = event.target.checked ? 'text' : 'password';
  });
  signIn.addEventListener('submit', event => {
    event.preventDefault();
    const valid = document.querySelector('#username').value.trim() === 'member' && password.value === 'zeroone';
    statusMessage.textContent = valid ? 'Welcome to the ZeroOne demo, member!' : 'Try the demo username and password shown above.';
    password.value = '';
  });
}
document.querySelector('#join')?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#memberName').value.trim();
  const topic = document.querySelector('#interest').value;
  statusMessage.textContent = name ? `Hi, I’m ${name}! I’d like to explore ${topic.toLowerCase()} and build a project with ZeroOne.` : 'Enter your name to create an introduction.';
});

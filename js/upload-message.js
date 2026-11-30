const showUploadMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  const close = () => {
    message.remove();
    document.removeEventListener('keydown', onKeydown, true);
    previousFocus.focus();
  };

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      close();
    }
  }

  button.addEventListener('click', close);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      close();
    }
  });

  document.body.appendChild(message);
  document.addEventListener('keydown', onKeydown, true);
  button.focus();
};

export {showUploadMessage};

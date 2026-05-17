const openBtn = document.getElementById('openBtn');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('closeBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    function showModal() {
      overlay.style.display = 'block';
    }
    function hideModal() {
      overlay.style.display = 'none';
    }

    openBtn.addEventListener('click', showModal);
    closeBtn.addEventListener('click', hideModal);
    cancelBtn.addEventListener('click', hideModal);
    overlay.addEventListener('click', function(e) {
      if(e.target === overlay) hideModal();
    });
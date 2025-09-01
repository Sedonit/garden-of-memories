// script.js - минимальная версия

// Функция перехода между комнатами
function enterRoom(roomId) {
  const validRooms = ['games', 'gallery', 'letters', 'dream-world', 'puzzles', 'secret'];
  if (validRooms.includes(roomId)) {
    window.location.href = `rooms/${roomId}.html`;
  } else {
    alert("Эта комната ещё в разработке...");
  }
}

// Возврат в лобби
function goBack() {
  window.location.href = '../lobby.html';
}

// Открытие модального окна
function openModal(content) {
  const modal = document.getElementById('detail-modal');
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = content;
  modal.style.display = 'flex';
}

// Закрытие модального окна
function closeModal() {
  document.getElementById('detail-modal').style.display = 'none';
}

// Обработчик клика вне модального окна
window.onclick = function(event) {
  const modal = document.getElementById('detail-modal');
  if (event.target === modal) {
    closeModal();
  }
}
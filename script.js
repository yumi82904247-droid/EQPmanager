// script.js

const generateBtn = document.getElementById('generateBtn');
const tableBody = document.getElementById('tableBody');

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const closeBtn = document.getElementById('closeBtn');


generateBtn.addEventListener('click', () => {

  const equipmentName =
    document.getElementById('equipmentName').value.trim();

  const equipmentNumber =
    document.getElementById('equipmentNumber').value.trim();

  const lifespan =
    document.getElementById('lifespan').value.trim();

  const createdDate =
    document.getElementById('createdDate').value;

  const memo =
    document.getElementById('memo').value.trim();

  // 필수값 검사
  if (
    !equipmentName ||
    !equipmentNumber ||
    !lifespan ||
    !createdDate
  ) {
    alert('필수 항목을 모두 입력해주세요.');
    return;
  }

  // QR에는 장비명만 저장
  const qrData = equipmentName;

  // 임시 div 생성
  const tempDiv = document.createElement('div');

  // QR 생성
  new QRCode(tempDiv, {

    text: qrData,

    width: 140,
    height: 140,

    colorDark: '#111827',
    colorLight: '#ffffff',

    correctLevel: QRCode.CorrectLevel.H

  });

  // QR 생성 완료 대기
  setTimeout(() => {

    let qrImageUrl = '';

    // canvas 방식 우선
    const canvas = tempDiv.querySelector('canvas');

    if (canvas) {

      qrImageUrl = canvas.toDataURL('image/png');

    } else {

      // img fallback
      const img = tempDiv.querySelector('img');

      if (img) {
        qrImageUrl = img.src;
      } else {
        alert('QR 생성 실패');
        return;
      }
    }

    // 테이블 행 추가
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>
        <img 
          src="${qrImageUrl}"
          class="qr-thumbnail"
        />
      </td>

      <td>${equipmentName}</td>
      <td>${equipmentNumber}</td>
      <td>${lifespan}</td>
      <td>${createdDate}</td>
      <td>${memo || '-'}</td>
    `;

    tableBody.prepend(row);

    // QR 클릭 확대
    const thumbnail =
      row.querySelector('.qr-thumbnail');

    thumbnail.addEventListener('click', () => {

      modal.classList.remove('hidden');

      modalImage.src = qrImageUrl;

    });

    // 입력 초기화
    document.getElementById('equipmentName').value = '';
    document.getElementById('equipmentNumber').value = '';
    document.getElementById('lifespan').value = '';
    document.getElementById('createdDate').value = '';
    document.getElementById('memo').value = '';

  }, 300);

});


// 모달 닫기
closeBtn.addEventListener('click', () => {

  modal.classList.add('hidden');

});


// 바깥 클릭 시 닫기
modal.addEventListener('click', (e) => {

  if (e.target === modal) {
    modal.classList.add('hidden');
  }

});
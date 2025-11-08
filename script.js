document.getElementById('contactForm').addEventListener('submit', function(event) {
    // 1. 기본 폼 제출 동작(페이지 새로고침) 방지
    event.preventDefault();

    // *이곳에 실제 서버로 데이터를 전송하는 AJAX/Fetch 코드를 추가하세요.*
    
    // 2. 입력란 초기화 (리셋)
    this.reset();
    
    // 3. 양식 요소와 감사 메시지 요소를 가져옴
    const formElement = document.getElementById('contactForm');
    const thankYouMessageElement = document.getElementById('thankYouMessage');

    // 4. 양식을 숨기고 감사 메시지를 표시
    formElement.classList.add('hidden');
    thankYouMessageElement.classList.remove('hidden');

    // (선택 사항) 일정 시간이 지난 후 다시 양식을 표시하려면 아래 코드를 사용합니다.
    /*
    setTimeout(function() {
        thankYouMessageElement.classList.add('hidden');
        formElement.classList.remove('hidden');
    }, 5000); // 5초 후에 양식 복원
    */
});
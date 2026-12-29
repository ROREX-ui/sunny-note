/* SUNNY NOTE V34 Study Data — 4 Languages + 건축기사 구조역학 (Step-by-step Mind Map Trees + 103 4-Choice Explanations) */
export const DEFAULT_STUDY_LINKS = {
  "en": {
    "title": "영어 (English)",
    "docUrl": "https://docs.google.com/document/d/1B2vAoPgfQhw2ZL68qECqLnW0lCoOW1GAczocdQYdY8M/edit",
    "nlmUrl": "https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b"
  },
  "ko": {
    "title": "한국어 (Korean)",
    "docUrl": "https://docs.google.com/document/d/17e0xLNnAEhX6NZ17gZ0s1gC-3HahfMRS1RCXN5A9oLM/edit",
    "nlmUrl": "https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b"
  },
  "vi": {
    "title": "베트남어 (Tiếng Việt)",
    "docUrl": "https://docs.google.com/document/d/1EfPbQ74HsDkagRGBFDexHEzJ603eOOC9KZfDiHcrnk8/edit",
    "nlmUrl": "https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b"
  },
  "es": {
    "title": "스페인어 (Español)",
    "docUrl": "https://docs.google.com/document/d/1HrJ3J3C1e5g9l2HPcRNB5Fm6DF3DnfxOl0JZXL8Iz9U/edit",
    "nlmUrl": "https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b"
  },
  "arch_mech": {
    "title": "건축기사 구조역학",
    "docUrl": "https://docs.google.com/document/d/14vomhDt4mB1ihBYISeXCGcFPOHRZOrHjrfWbgiZV8Cg/edit",
    "nlmUrl": "https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b"
  }
};

export const STUDY_SUBJECTS = {
  "en": {
    "id": "en",
    "title": "영어",
    "titleVi": "Tiếng Anh",
    "titleEn": "English",
    "ttsLang": "en-US",
    "phrases": {
      "conv": [
        {
          "text": "Hi, how have you been lately?",
          "pron": "하이, 하우 해브 유 빈 레이틀리?",
          "ko": "안녕, 요즘 어떻게 지냈어?",
          "vi": "Chào bạn, dạo này bạn thế nào?",
          "en": "Friendly check-in with someone you already know."
        },
        {
          "text": "Could you speak a little more slowly, please?",
          "pron": "쿠드 유 스피크 어 리틀 모어 슬로울리, 플리즈?",
          "ko": "조금만 더 천천히 말씀해 주시겠어요?",
          "vi": "Bạn có thể nói chậm hơn một chút được không?",
          "en": "Polite request when someone speaks too fast."
        },
        {
          "text": "Sorry, I didn't catch that. Could you repeat it?",
          "pron": "쏘리, 아이 디든트 캐치 댓. 쿠드 유 리피트 잇?",
          "ko": "죄송해요, 못 들었어요. 다시 말씀해 주시겠어요?",
          "vi": "Xin lỗi, tôi nghe không rõ. Bạn có thể nhắc lại không?",
          "en": "Natural way to ask someone to say something again."
        },
        {
          "text": "Excuse me, where is the nearest subway station?",
          "pron": "익스큐즈 미, 웨어 이즈 더 니어리스트 서브웨이 스테이션?",
          "ko": "실례합니다, 가장 가까운 지하철역이 어디인가요?",
          "vi": "Xin lỗi, ga tàu điện ngầm gần nhất ở đâu ạ?",
          "en": "Polite way to ask for transit directions."
        },
        {
          "text": "What time does the bus usually arrive?",
          "pron": "왓 타임 더즈 더 버스 유주얼리 어라이브?",
          "ko": "버스는 보통 몇 시에 도착하나요?",
          "vi": "Xe buýt thường đến lúc mấy giờ vậy?",
          "en": "Asking about a regular bus schedule."
        },
        {
          "text": "Do you have the Wi-Fi password here?",
          "pron": "두 유 해브 더 와이파이 패스워드 히어?",
          "ko": "여기 와이파이 비밀번호 알 수 있을까요?",
          "vi": "Ở đây có mật khẩu Wi-Fi không ạ?",
          "en": "Common question in cafes, hotels, and offices."
        },
        {
          "text": "I'm on my way. I'll be there in ten minutes.",
          "pron": "아임 온 마이 웨이. 아일 비 데어 인 텐 미닛츠.",
          "ko": "가는 중이에요. 10분 뒤에 도착할게요.",
          "vi": "Tôi đang trên đường đến. 10 phút nữa tôi tới.",
          "en": "Updating someone on your arrival time."
        },
        {
          "text": "Thank you so much for your help today.",
          "pron": "땡큐 쏘 머치 포 유어 헬프 투데이.",
          "ko": "오늘 도와주셔서 정말 감사합니다.",
          "vi": "Cảm ơn bạn rất nhiều vì đã giúp đỡ hôm nay.",
          "en": "Warm expression of gratitude."
        },
        {
          "text": "I'm sorry I'm late. Traffic was really bad.",
          "pron": "아임 쏘리 아임 레이트. 트래픽 워즈 리얼리 배드.",
          "ko": "늦어서 죄송해요. 차가 정말 많이 막혔어요.",
          "vi": "Xin lỗi tôi đến muộn. Đường kẹt xe quá.",
          "en": "Apologizing politely for arriving late."
        },
        {
          "text": "Let's keep in touch and grab coffee soon.",
          "pron": "렛츠 킵 인 터치 앤 그랩 커피 쑨.",
          "ko": "계속 연락하고 조만간 커피 한잔해요.",
          "vi": "Hãy giữ liên lạc và sớm đi uống cà phê nhé.",
          "en": "Friendly closing after meeting someone."
        }
      ],
      "market": [
        {
          "text": "How much are these strawberries per pound?",
          "pron": "하우 머치 아 디즈 스트로베리즈 퍼 파운드?",
          "ko": "이 딸기 1파운드에 얼마인가요?",
          "vi": "Dâu tây này bao nhiêu tiền một pound ạ?",
          "en": "Asking the unit price for produce."
        },
        {
          "text": "Can I get a kilo of ripe mangoes, please?",
          "pron": "캔 아이 겟 어 킬로 오브 라이프 망고즈, 플리즈?",
          "ko": "잘 익은 망고 1킬로 주세요.",
          "vi": "Cho tôi một ký xoài chín được không ạ?",
          "en": "Ordering fruit by weight and ripeness."
        },
        {
          "text": "Are these vegetables locally grown and fresh?",
          "pron": "아 디즈 베지터블즈 로컬리 그로운 앤 프레시?",
          "ko": "이 채소들은 지역에서 난 신선한 것인가요?",
          "vi": "Rau này có phải rau địa phương và tươi không ạ?",
          "en": "Checking origin and freshness at a market."
        },
        {
          "text": "Could you give me a better price if I buy three?",
          "pron": "쿠드 유 기브 미 어 베터 프라이스 이프 아이 바이 쓰리?",
          "ko": "세 개 사면 좀 더 싸게 해 주실 수 있나요?",
          "vi": "Nếu tôi mua ba cái thì có bớt giá được không ạ?",
          "en": "Polite way to negotiate a bundle discount."
        },
        {
          "text": "That's a little over my budget. Can you do ten dollars?",
          "pron": "댓츠 어 리틀 오버 마이 버짓. 캔 유 두 텐 달러즈?",
          "ko": "제 예산보다 조금 높네요. 10달러에 될까요?",
          "vi": "Hơi vượt quá ngân sách của tôi. Bớt còn 10 đô được không?",
          "en": "Friendly bargaining with a clear counter-offer."
        },
        {
          "text": "May I sample one before I buy?",
          "pron": "메이 아이 샘플 원 비포 아이 바이?",
          "ko": "사기 전에 하나만 맛봐도 될까요?",
          "vi": "Tôi có thể ăn thử một miếng trước khi mua không?",
          "en": "Asking to taste fruit or snacks at a stall."
        },
        {
          "text": "Please pick the ones that aren't bruised.",
          "pron": "플리즈 픽 더 원즈 댓 아른트 브루즈드.",
          "ko": "멍들지 않은 것으로 골라 주세요.",
          "vi": "Làm ơn chọn giúp tôi những quả không bị dập nhé.",
          "en": "Asking the vendor to choose undamaged produce."
        },
        {
          "text": "Do you have change for a twenty-dollar bill?",
          "pron": "두 유 해브 체인지 포 어 트웬티 달러 빌?",
          "ko": "20달러짜리 거스름돈 있으세요?",
          "vi": "Bạn có tiền lẻ thối lại tờ 20 đô không?",
          "en": "Checking if the vendor can break a larger bill."
        },
        {
          "text": "Could you put those in a separate bag, please?",
          "pron": "쿠드 유 풋 도즈 인 어 세퍼릿 백, 플리즈?",
          "ko": "그건 따로 봉투에 담아 주시겠어요?",
          "vi": "Bạn bỏ riêng những thứ đó vào túi khác giúp tôi nhé?",
          "en": "Separating delicate or raw items when packing."
        },
        {
          "text": "Thanks, I'll take two bunches of scallions too.",
          "pron": "땡스, 아일 테이크 투 번치즈 오브 스캘리언즈 투.",
          "ko": "감사해요, 쪽파 두 단도 같이 살게요.",
          "vi": "Cảm ơn, tôi lấy thêm hai bó hành lá nữa nhé.",
          "en": "Adding another item before paying."
        }
      ],
      "shopping": [
        {
          "text": "I'm just browsing for now, thanks.",
          "pron": "아임 저스트 브라우징 포 나우, 땡스.",
          "ko": "지금은 그냥 둘러보는 중이에요, 감사합니다.",
          "vi": "Tôi chỉ xem qua thôi, cảm ơn nhé.",
          "en": "Polite reply when staff ask if you need help."
        },
        {
          "text": "Do you have this jacket in a medium?",
          "pron": "두 유 해브 디스 재킷 인 어 미디엄?",
          "ko": "이 재킷 미디엄 사이즈 있나요?",
          "vi": "Áo khoác này có cỡ M (vừa) không ạ?",
          "en": "Asking for a specific clothing size."
        },
        {
          "text": "Where are the fitting rooms?",
          "pron": "웨어 아 더 피팅 룸즈?",
          "ko": "탈의실이 어디에 있나요?",
          "vi": "Phòng thử đồ ở đâu ạ?",
          "en": "Finding where to try on clothes."
        },
        {
          "text": "It feels a bit tight around the shoulders. Can I try the next size up?",
          "pron": "잇 필즈 어 빗 타이트 어라운드 더 숄더즈. 캔 아이 트라이 더 넥스트 사이즈 업?",
          "ko": "어깨 쪽이 조금 끼네요. 한 치수 큰 거 입어 봐도 될까요?",
          "vi": "Phần vai hơi chật. Tôi thử cỡ lớn hơn một số được không?",
          "en": "Explaining fit and requesting a larger size."
        },
        {
          "text": "Is this item on sale, or is it full price?",
          "pron": "이즈 디스 아이템 온 세일, 오어 이즈 잇 풀 프라이스?",
          "ko": "이 상품 할인 중인가요, 아니면 정가인가요?",
          "vi": "Món này đang giảm giá hay là giá gốc ạ?",
          "en": "Checking whether a discount applies."
        },
        {
          "text": "Does the price include sales tax?",
          "pron": "더즈 더 프라이스 인클루드 세일즈 택스?",
          "ko": "이 가격에 세금이 포함되어 있나요?",
          "vi": "Giá này đã bao gồm thuế chưa ạ?",
          "en": "Important question in countries where tax is added at checkout."
        },
        {
          "text": "What is your return and exchange policy?",
          "pron": "왓 이즈 유어 리턴 앤 익스체인지 폴리시?",
          "ko": "반품과 교환 규정이 어떻게 되나요?",
          "vi": "Chính sách đổi trả hàng ở đây như thế nào ạ?",
          "en": "Checking how long you can return or swap an item."
        },
        {
          "text": "Can I pay by contactless card or Apple Pay?",
          "pron": "캔 아이 페이 바이 컨택트리스 카드 오어 애플 페이?",
          "ko": "비접촉 카드나 애플페이로 결제할 수 있나요?",
          "vi": "Tôi có thể thanh toán bằng thẻ chạm hoặc Apple Pay không?",
          "en": "Asking about modern payment methods."
        },
        {
          "text": "Could I get a gift receipt with that, please?",
          "pron": "쿠드 아이 겟 어 기프트 리시트 위드 댓, 플리즈?",
          "ko": "선물용 영수증도 같이 받을 수 있을까요?",
          "vi": "Cho tôi xin hóa đơn quà tặng kèm theo được không ạ?",
          "en": "Requesting a receipt without the price for gifts."
        },
        {
          "text": "Are there any other colors in stock?",
          "pron": "아 데어 애니 아더 컬러즈 인 스탁?",
          "ko": "재고가 있는 다른 색상이 있나요?",
          "vi": "Còn màu nào khác trong kho không ạ?",
          "en": "Asking about color availability."
        }
      ],
      "dining": [
        {
          "text": "A table for two, please. How long is the wait?",
          "pron": "어 테이블 포 투, 플리즈. 하우 롱 이즈 더 웨이트?",
          "ko": "두 명 자리 부탁해요. 대기 시간이 얼마나 되나요?",
          "vi": "Cho tôi bàn cho hai người ạ. Phải chờ khoảng bao lâu?",
          "en": "Checking in at a restaurant host stand."
        },
        {
          "text": "Could we see the menu and today's specials?",
          "pron": "쿠드 위 씨 더 메뉴 앤 투데이즈 스페셜즈?",
          "ko": "메뉴판과 오늘의 추천 메뉴를 볼 수 있을까요?",
          "vi": "Cho chúng tôi xem thực đơn và món đặc biệt hôm nay nhé.",
          "en": "Asking for the menu and chef specials."
        },
        {
          "text": "What would you recommend if I want something light?",
          "pron": "왓 우드 유 레커멘드 이프 아이 원트 썸띵 라이트?",
          "ko": "가볍게 먹을 수 있는 걸로 추천해 주실 만한 게 있나요?",
          "vi": "Nếu tôi muốn ăn nhẹ thì bạn gợi ý món gì ạ?",
          "en": "Asking the server for a lighter dish recommendation."
        },
        {
          "text": "I'm allergic to peanuts and shellfish. Does this dish contain either?",
          "pron": "아임 얼러직 투 피넛츠 앤 쉘피시. 더즈 디스 디시 컨테인 이더?",
          "ko": "땅콩과 갑각류 알레르기가 있어요. 이 요리에 들어가나요?",
          "vi": "Tôi bị dị ứng đậu phộng và hải sản có vỏ. Món này có chứa không ạ?",
          "en": "Essential phrase for food safety and allergies."
        },
        {
          "text": "Could you make it mild, not too spicy?",
          "pron": "쿠드 유 메이크 잇 마일드, 낫 투 스파이시?",
          "ko": "너무 맵지 않게 순하게 만들어 주시겠어요?",
          "vi": "Bạn làm ít cay thôi, đừng cay quá được không?",
          "en": "Requesting a milder spice level."
        },
        {
          "text": "I'll have the grilled salmon with no butter, please.",
          "pron": "아일 해브 더 그릴드 새먼 위드 노 버터, 플리즈.",
          "ko": "버터 뺀 연어 구이로 주세요.",
          "vi": "Cho tôi cá hồi nướng, không thêm bơ nhé.",
          "en": "Ordering with a simple ingredient modification."
        },
        {
          "text": "Could we get some tap water and extra napkins?",
          "pron": "쿠드 위 겟 썸 탭 워터 앤 엑스트라 냅킨즈?",
          "ko": "물 좀 주시고 냅킨도 더 갖다 주시겠어요?",
          "vi": "Cho chúng tôi xin ít nước lọc và thêm khăn giấy nhé.",
          "en": "Asking for water and table items."
        },
        {
          "text": "Excuse me, we're ready for the check, please.",
          "pron": "익스큐즈 미, 위어 레디 포 더 체크, 플리즈.",
          "ko": "실례합니다, 계산서 부탁드려요.",
          "vi": "Xin lỗi, cho chúng tôi tính tiền ạ.",
          "en": "Polite US phrasing for asking for the bill."
        },
        {
          "text": "Could we split the bill evenly between two cards?",
          "pron": "쿠드 위 스플릿 더 빌 이븐리 비트윈 투 카드즈?",
          "ko": "카드 두 장으로 똑같이 나눠서 계산할 수 있을까요?",
          "vi": "Chúng tôi chia đều hóa đơn thanh toán bằng hai thẻ được không?",
          "en": "Asking to divide the check equally."
        },
        {
          "text": "Everything was delicious! Could I get a box to go?",
          "pron": "에브리띵 워즈 딜리셔스! 쿠드 아이 겟 어 박스 투 고?",
          "ko": "정말 맛있었어요! 남은 음식 포장 용기 좀 주시겠어요?",
          "vi": "Món nào cũng ngon! Cho tôi xin hộp để gói mang về nhé.",
          "en": "Complimenting the meal and asking for a takeout box."
        }
      ]
    },
    "grammar": [
      {
        "title": "1. Be동사 vs 일반동사 (현재형 질문)",
        "pattern": "Am/Are/Is + S + ...?  |  Do/Does + S + 동사원형 ...?",
        "explainKo": "상태·위치·신분은 Be동사(am/are/is)로 묻고, 행동·습관·소유는 Do/Does로 묻습니다. 3인칭 단수(he/she/it)일 때는 does를 쓰고 뒤의 동사는 원형으로 둡니다.",
        "explainVi": "Dùng động từ to be (am/are/is) để hỏi về trạng thái, vị trí, danh tính. Dùng trợ động từ Do/Does cho hành động thường ngày; với chủ ngữ ngôi thứ ba số ít (he/she/it), dùng Does + động từ nguyên mẫu.",
        "explainEn": "Use be-verbs for states, locations, and identity, and use do/does + base verb for actions and habits. Keep the main verb in base form after does.",
        "examples": [
          {
            "text": "Is the fitting room on the second floor?",
            "ko": "탈의실이 2층에 있나요?",
            "vi": "Phòng thử đồ ở tầng hai phải không?",
            "en": "Location question using a be-verb."
          },
          {
            "text": "Does this dish contain peanuts?",
            "ko": "이 요리에 땅콩이 들어가나요?",
            "vi": "Món này có chứa đậu phộng không?",
            "en": "Action/content question with does + base verb."
          },
          {
            "text": "Do you accept credit cards here?",
            "ko": "여기 신용카드 받나요?",
            "vi": "Ở đây có nhận thẻ tín dụng không?",
            "en": "Yes/no question for a store policy."
          }
        ]
      },
      {
        "title": "2. 공손한 부탁과 요청 (Could / Would / Can)",
        "pattern": "Could you + 동사원형 ...?  |  Would you mind + 동사-ing ...?",
        "explainKo": "Can you보다 Could you가 훨씬 정중합니다. 식당·상점·낯선 사람에게는 Could I get... / Could you... / I'd like... 표현을 쓰면 자연스럽습니다.",
        "explainVi": "'Could you' lịch sự hơn 'Can you'. Khi gọi món, hỏi đường hay nhờ giúp đỡ người lạ, hãy dùng 'Could I get...', 'Could you...' hoặc 'I would like...'.",
        "explainEn": "Could and would soften requests compared to can or want. Use 'Could I get...' for ordering and 'Would you mind + V-ing' for very polite favors.",
        "examples": [
          {
            "text": "Could you speak a little more slowly, please?",
            "ko": "조금만 더 천천히 말씀해 주시겠어요?",
            "vi": "Bạn có thể nói chậm hơn một chút được không?",
            "en": "Polite request for slower speech."
          },
          {
            "text": "I'd like a cup of iced tea, please.",
            "ko": "아이스티 한 잔 주세요.",
            "vi": "Cho tôi một ly trà đá nhé.",
            "en": "Polite way to order instead of 'I want'."
          },
          {
            "text": "Would you mind lowering the volume?",
            "ko": "소리 좀 줄여 주실 수 있을까요?",
            "vi": "Bạn có phiền vặn nhỏ âm lượng chút không?",
            "en": "Very polite request using a gerund."
          }
        ]
      },
      {
        "title": "3. 현재진행형 (지금 이 순간)",
        "pattern": "S + am/are/is + 동사-ing",
        "explainKo": "지금 진행 중인 동작이나 임시 상태를 말할 때 씁니다. 매일 반복하는 습관(현재형)과 구분하세요.",
        "explainVi": "Dùng để diễn tả hành động đang diễn ra ngay lúc nói hoặc tình huống tạm thời. Khác với thì hiện tại đơn dùng cho thói quen hằng ngày.",
        "explainEn": "Use present continuous for actions happening right now or temporary situations, distinct from present simple for habits.",
        "examples": [
          {
            "text": "I'm just browsing for now, thanks.",
            "ko": "지금은 그냥 둘러보는 중이에요, 감사합니다.",
            "vi": "Hiện tại tôi chỉ xem qua thôi, cảm ơn nhé.",
            "en": "Temporary action happening in the store."
          },
          {
            "text": "We're waiting for a table for two.",
            "ko": "저희는 두 명 자리를 기다리는 중이에요.",
            "vi": "Chúng tôi đang chờ bàn cho hai người.",
            "en": "Action in progress right now."
          },
          {
            "text": "He's calling the driver right now.",
            "ko": "그는 지금 기사님께 전화하는 중이에요.",
            "vi": "Anh ấy đang gọi cho tài xế ngay lúc này.",
            "en": "Live ongoing action."
          }
        ]
      },
      {
        "title": "4. 가산 / 불가산 명사와 수량 표현",
        "pattern": "How many + 복수 가산명사  |  How much + 불가산명사",
        "explainKo": "하나씩 셀 수 있는 명사(apples, bags)는 many/a few를 쓰고, 셀 수 없는 명사(water, rice, money, sugar)는 much/a little을 씁니다. 가격을 물을 때는 항상 How much입니다.",
        "explainVi": "Danh từ đếm được số nhiều (apples, bags) đi với many/a few. Danh từ không đếm được (water, rice, money) đi với much/a little. Khi hỏi giá tiền luôn dùng 'How much'.",
        "explainEn": "Pair many/a few with plural countable nouns and much/a little with uncountable nouns. Always use 'How much' to ask for prices.",
        "examples": [
          {
            "text": "How many apples do you need?",
            "ko": "사과가 몇 개 필요하세요?",
            "vi": "Bạn cần bao nhiêu quả táo?",
            "en": "Countable noun with 'how many'."
          },
          {
            "text": "How much is this leather bag?",
            "ko": "이 가죽 가방은 얼마인가요?",
            "vi": "Chiếc túi da này giá bao nhiêu?",
            "en": "Price question with 'how much'."
          },
          {
            "text": "Just a little sugar in my coffee, please.",
            "ko": "커피에 설탕은 조금만 넣어 주세요.",
            "vi": "Cho tôi một ít đường vào cà phê thôi nhé.",
            "en": "Uncountable noun with 'a little'."
          }
        ]
      },
      {
        "title": "5. 과거형 (이미 끝난 일 말하기)",
        "pattern": "규칙: 동사 + -ed  |  불규칙: go→went, buy→bought, eat→ate",
        "explainKo": "yesterday, last week, ago처럼 끝난 시점을 말할 때는 과거형을 씁니다. 의문문과 부정문에서는 did / didn't 뒤에 다시 동사원형이 옵니다.",
        "explainVi": "Dùng thì quá khứ đơn khi có thời điểm đã kết thúc (yesterday, last week, ago). Trong câu hỏi và phủ định, sau did/didn't động từ trở về dạng nguyên mẫu.",
        "explainEn": "Use past simple with finished time markers. Remember to revert to the base verb after did or didn't.",
        "examples": [
          {
            "text": "I bought these shoes at the outlet yesterday.",
            "ko": "어제 아웃렛에서 이 신발을 샀어요.",
            "vi": "Hôm qua tôi đã mua đôi giày này ở cửa hàng outlet.",
            "en": "Irregular past verb 'bought'."
          },
          {
            "text": "Did you enjoy the meal?",
            "ko": "식사 맛있게 하셨어요?",
            "vi": "Bạn có thấy bữa ăn ngon không?",
            "en": "Past question using did + base verb."
          },
          {
            "text": "Sorry, I didn't catch what you said.",
            "ko": "죄송해요, 말씀하신 걸 못 들었어요.",
            "vi": "Xin lỗi, tôi không nghe rõ bạn vừa nói gì.",
            "en": "Negative past using didn't + base verb."
          }
        ]
      },
      {
        "title": "6. 비교급과 최상급 (가격·크기 비교)",
        "pattern": "짧은 형용사 + -er / -est  |  more / most + 긴 형용사",
        "explainKo": "두 대상을 비교할 때는 cheaper, bigger, more comfortable + than을 쓰고, 셋 이상 중 최고는 the cheapest, the nearest처럼 the + 최상급을 씁니다.",
        "explainVi": "So sánh hai đối tượng dùng tính từ ngắn + -er hoặc more + tính từ dài + than. So sánh nhất dùng the + tính từ ngắn + -est hoặc the most + tính từ dài.",
        "explainEn": "Use -er / more + than to compare two things, and the + -est / the most for the extreme in a group of three or more.",
        "examples": [
          {
            "text": "This market is cheaper than the supermarket.",
            "ko": "이 시장이 슈퍼마켓보다 더 저렴해요.",
            "vi": "Khu chợ này rẻ hơn siêu thị.",
            "en": "Short adjective comparative."
          },
          {
            "text": "Could I try a bigger size?",
            "ko": "더 큰 사이즈를 입어 봐도 될까요?",
            "vi": "Tôi có thể thử cỡ lớn hơn không?",
            "en": "Doubled consonant spelling in 'bigger'."
          },
          {
            "text": "Where is the nearest subway station?",
            "ko": "가장 가까운 지하철역이 어디인가요?",
            "vi": "Ga tàu điện ngầm gần nhất ở đâu ạ?",
            "en": "Superlative form with 'the'."
          }
        ]
      }
    ],
    "vocabQuiz": [
      {
        "q": "다음 중 '거스름돈'에 해당하는 영어 단어는?",
        "ttsText": "Do you have change for a twenty-dollar bill?",
        "choices": [
          "change",
          "receipt",
          "discount",
          "tip"
        ],
        "answer": 0,
        "explain": "change는 잔돈·거스름돈을 뜻합니다. receipt는 영수증, discount는 할인, tip은 팁입니다.",
        "choiceNotes": [
          "정답: change는 결제 후 돌려받는 거스름돈(잔돈)입니다.",
          "오답: receipt는 결제 내역을 적은 영수증입니다.",
          "오답: discount는 가격을 깎아 주는 할인입니다.",
          "오답: tip은 서비스에 감사하며 남기는 봉사료입니다."
        ]
      },
      {
        "q": "미국 식당에서 '계산서'를 달라고 할 때 가장 흔히 쓰는 단어는?",
        "ttsText": "We're ready for the check, please.",
        "choices": [
          "menu",
          "check",
          "tray",
          "order"
        ],
        "answer": 1,
        "explain": "미국 영어에서는 식당 계산서를 check(또는 bill)라고 부릅니다.",
        "choiceNotes": [
          "오답: menu는 음식을 고를 때 보는 메뉴판입니다.",
          "정답: 미국 식당에서는 계산서를 check(또는 bill)라고 부릅니다.",
          "오답: tray는 음식을 올려놓는 쟁반입니다.",
          "오답: order는 주문 또는 주문한 음식을 뜻합니다."
        ]
      },
      {
        "q": "'I'm just browsing'의 가장 자연스러운 뜻은?",
        "ttsText": "I'm just browsing for now, thanks.",
        "choices": [
          "지금 결제할게요",
          "교환하러 왔어요",
          "그냥 둘러보는 중이에요",
          "포장해 주세요"
        ],
        "answer": 2,
        "explain": "browse는 구매를 결정하기 전에 천천히 둘러본다는 뜻입니다.",
        "choiceNotes": [
          "오답: '지금 결제할게요'는 I'm ready to pay / check out입니다.",
          "오답: '교환하러 왔어요'는 I'd like to exchange this입니다.",
          "정답: browse는 구매 전 천천히 둘러본다는 뜻이라 가장 자연스럽습니다.",
          "오답: '포장해 주세요'는 Could I get this to go?입니다."
        ]
      },
      {
        "q": "음식이 '순한 / 안 매운' 상태를 뜻하는 단어는?",
        "ttsText": "Could you make it mild, please?",
        "choices": [
          "spicy",
          "bitter",
          "sour",
          "mild"
        ],
        "answer": 3,
        "explain": "mild는 맵지 않고 순한 맛을 뜻합니다. spicy(매운), bitter(쓴), sour(신).",
        "choiceNotes": [
          "오답: spicy는 '매운' 맛입니다.",
          "오답: bitter는 커피·약처럼 '쓴' 맛입니다.",
          "오답: sour는 레몬처럼 '신' 맛입니다.",
          "정답: mild는 맵거나 자극적이지 않고 순한 맛을 뜻합니다."
        ]
      },
      {
        "q": "옷 가게에서 옷을 입어 보는 곳은?",
        "ttsText": "Where are the fitting rooms?",
        "choices": [
          "fitting room",
          "storage room",
          "checkout lane",
          "waiting area"
        ],
        "answer": 0,
        "explain": "fitting room(또는 changing room)은 탈의실입니다.",
        "choiceNotes": [
          "정답: fitting room(changing room)은 옷을 입어 보는 탈의실입니다.",
          "오답: storage room은 물건을 쌓아 두는 창고입니다.",
          "오답: checkout lane은 돈을 내는 계산대 줄입니다.",
          "오답: waiting area는 순서를 기다리는 대기 공간입니다."
        ]
      },
      {
        "q": "'갑각류' 알레르기를 말할 때 쓰는 단어는?",
        "ttsText": "I'm allergic to shellfish.",
        "choices": [
          "dairy",
          "shellfish",
          "wheat",
          "peanuts"
        ],
        "answer": 1,
        "explain": "shellfish는 새우·게·조개 같은 갑각류와 어패류를 뜻합니다.",
        "choiceNotes": [
          "오답: dairy는 우유·치즈·버터 같은 유제품입니다.",
          "정답: shellfish는 새우·게·조개 등 갑각류와 어패류입니다.",
          "오답: wheat는 빵·면에 들어가는 밀(밀가루)입니다.",
          "오답: peanuts는 견과류의 일종인 땅콩입니다."
        ]
      },
      {
        "q": "과일이 '잘 익은' 상태를 표현하는 형용사는?",
        "ttsText": "Can I get a kilo of ripe mangoes?",
        "choices": [
          "raw",
          "stale",
          "ripe",
          "bruised"
        ],
        "answer": 2,
        "explain": "ripe는 잘 익은 상태, bruised는 멍든 상태, stale은 상했거나 눅눅한 상태입니다.",
        "choiceNotes": [
          "오답: raw는 익히지 않은 날것·생것 상태입니다.",
          "오답: stale은 오래되어 눅눅하거나 신선하지 않은 상태입니다.",
          "정답: ripe는 과일이 먹기 좋게 잘 익은 상태입니다.",
          "오답: bruised는 떨어뜨리거나 눌려 멍든 상태입니다."
        ]
      },
      {
        "q": "선물 줄 때 가격을 가리고 받는 영수증은?",
        "ttsText": "Could I get a gift receipt?",
        "choices": [
          "tax form",
          "store credit",
          "warranty card",
          "gift receipt"
        ],
        "answer": 3,
        "explain": "gift receipt는 가격은 숨기고 교환·반품용 정보만 적은 선물용 영수증입니다.",
        "choiceNotes": [
          "오답: tax form은 세금 신고·환급 서류입니다.",
          "오답: store credit은 환불 대신 매장에서 쓸 수 있는 적립금입니다.",
          "오답: warranty card는 고장 수리를 보증하는 보증서입니다.",
          "정답: gift receipt는 가격을 숨기고 교환·반품 정보만 남긴 선물용 영수증입니다."
        ]
      },
      {
        "q": "'Split the bill'의 뜻으로 알맞은 것은?",
        "ttsText": "Could we split the bill evenly?",
        "choices": [
          "계산 금액을 나누다",
          "현금으로 내다",
          "남은 음식을 싸다",
          "계산서를 잃어버리다"
        ],
        "answer": 0,
        "explain": "split the bill은 계산 금액을 여러 사람이 나누어 결제한다는 뜻입니다.",
        "choiceNotes": [
          "정답: split the bill은 여럿이 계산 금액을 나누어(더치페이) 내는 것입니다.",
          "오답: '현금으로 내다'는 pay in cash입니다.",
          "오답: '남은 음식을 싸다'는 pack the leftovers / box it up입니다.",
          "오답: '계산서를 잃어버리다'는 lose the bill입니다."
        ]
      },
      {
        "q": "옷이 '어깨가 조금 끼다'를 뜻하는 단어는?",
        "ttsText": "It feels a bit tight around the shoulders.",
        "choices": [
          "loose",
          "tight",
          "heavy",
          "short"
        ],
        "answer": 1,
        "explain": "tight는 몸에 꼭 끼는 느낌, 반대는 loose(헐렁한)입니다.",
        "choiceNotes": [
          "오답: loose는 '헐렁한·여유 있는'으로 정반대 뜻입니다.",
          "정답: tight는 어깨·허리 등이 몸에 꼭 끼어 작다는 뜻입니다.",
          "오답: heavy는 무게가 '무거운' 상태입니다.",
          "오답: short는 길이·키가 '짧은' 상태입니다."
        ]
      },
      {
        "q": "'I didn't catch that'이 일상 대화에서 뜻하는 바는?",
        "ttsText": "Sorry, I didn't catch that.",
        "choices": [
          "물건을 놓쳤다",
          "약속을 잊었다",
          "말씀을 잘 못 들었다",
          "버스를 놓쳤다"
        ],
        "answer": 2,
        "explain": "상대의 말을 놓쳐서 잘 못 들었을 때 쓰는 매우 자연스러운 표현입니다.",
        "choiceNotes": [
          "오답: 물리적 물건을 놓친 것은 dropped / missed입니다.",
          "오답: 약속을 잊은 것은 forgot the appointment입니다.",
          "정답: catch가 대화에서는 '말을 알아듣다'이므로 I didn't catch that은 '잘 못 들었다'입니다.",
          "오답: 버스를 놓친 것은 missed the bus입니다."
        ]
      },
      {
        "q": "미국에서 '포장 용기(남은 음식 담는 상자)'를 요청할 때 쓰는 표현은?",
        "ttsText": "Could I get a box to go?",
        "choices": [
          "a table cloth",
          "a dining tray",
          "a cup sleeve",
          "a box to go"
        ],
        "answer": 3,
        "explain": "to go는 포장해 가져간다는 뜻이며, a box to go는 남은 음식용 포장 상자를 뜻합니다.",
        "choiceNotes": [
          "오답: a table cloth는 식탁 위에 까는 식탁보입니다.",
          "오답: a dining tray는 식판을 뜻합니다.",
          "오답: a cup sleeve는 뜨거운 컵을 감싸는 홀더입니다.",
          "정답: a box to go는 남은 음식을 담아 가져가는 포장 상자입니다."
        ]
      }
    ],
    "grammarQuiz": [
      {
        "q": "빈칸에 알맞은 것은?  ___ this dish contain peanuts?",
        "choices": [
          "Is",
          "Does",
          "Do",
          "Are"
        ],
        "answer": 1,
        "explain": "일반동사 contain이 있고 주어가 3인칭 단수(this dish)이므로 Does를 씁니다.",
        "choiceNotes": [
          "오답: 뒤에 일반동사 contain이 있으므로 Be동사 Is는 쓸 수 없습니다.",
          "정답: 일반동사 질문이고 주어가 3인칭 단수(this dish)이므로 Does가 맞습니다.",
          "오답: Do는 I·you·we·they·복수 주어에 씁니다.",
          "오답: Are 역시 Be동사이며 복수 주어용이라 틀립니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Where ___ the nearest subway station?",
        "choices": [
          "do",
          "does",
          "is",
          "are"
        ],
        "answer": 2,
        "explain": "단수 명사(the nearest subway station)의 위치를 묻는 Be동사 질문이므로 is가 맞습니다.",
        "choiceNotes": [
          "오답: 뒤에 동사원형이 없는 위치 질문이므로 조동사 do는 안 됩니다.",
          "오답: does도 일반동사 질문용이므로 여기선 틀립니다.",
          "정답: 주어(the nearest subway station)가 단수이고 위치를 묻는 Be동사 질문이므로 is가 맞습니다.",
          "오답: are는 복수 주어(stations 등)에 씁니다."
        ]
      },
      {
        "q": "가장 공손하고 자연스러운 주문 표현은?",
        "choices": [
          "Give me a coffee.",
          "Want coffee now.",
          "I wanting a coffee.",
          "I'd like a coffee, please."
        ],
        "answer": 3,
        "explain": "I'd like...는 I want...보다 훨씬 공손하고 자연스러운 주문 표현입니다.",
        "choiceNotes": [
          "오답: Give me...는 명령조라 매장·식당에서 무례하게 들립니다.",
          "오답: 주어와 동사 호응이 빠진 거친 조각 문장입니다.",
          "오답: want는 상태동사라 진행형(wanting)으로 쓰지 않으며 am도 빠졌습니다.",
          "정답: I'd like..., please.가 가장 공손하고 자연스러운 주문 표현입니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Would you mind ___ the door?",
        "choices": [
          "closing",
          "close",
          "to close",
          "closed"
        ],
        "answer": 0,
        "explain": "Would you mind 뒤에는 동명사(-ing)가 와야 합니다.",
        "choiceNotes": [
          "정답: Would you mind 뒤에는 항상 동명사(-ing)가 옵니다.",
          "오답: 동사원형 close는 mind 뒤에 올 수 없습니다.",
          "오답: to부정사(to close)는 mind 뒤에 쓰지 않습니다.",
          "오답: 과거분사 closed는 문법상 어색합니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  How ___ apples do you want?",
        "choices": [
          "much",
          "many",
          "little",
          "few"
        ],
        "answer": 1,
        "explain": "apples는 셀 수 있는 복수 명사이므로 How many를 씁니다.",
        "choiceNotes": [
          "오답: much는 셀 수 없는 명사(water, sugar 등)와 씁니다.",
          "정답: apples는 셀 수 있는 복수 명사이므로 How many를 씁니다.",
          "오답: little은 불가산 명사 앞에서 '거의 없는' 뜻이라 맞지 않습니다.",
          "오답: few는 '수량을 묻는' How ___ 질문 틀에 쓰지 않습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Just a ___ sugar in my tea, please.",
        "choices": [
          "many",
          "few",
          "little",
          "much"
        ],
        "answer": 2,
        "explain": "sugar는 셀 수 없는 명사이므로 '조금'을 뜻하는 a little을 씁니다.",
        "choiceNotes": [
          "오답: many는 셀 수 있는 복수 명사에만 씁니다.",
          "오답: a few도 셀 수 있는 복수 명사용입니다.",
          "정답: sugar는 셀 수 없는 명사이므로 '조금'은 a little을 씁니다.",
          "오답: 'a much'라는 표현 자체가 영어에 없습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Sorry, I didn't ___ what you said.",
        "choices": [
          "caught",
          "catching",
          "catches",
          "catch"
        ],
        "answer": 3,
        "explain": "didn't 뒤에는 반드시 동사원형(catch)이 와야 합니다.",
        "choiceNotes": [
          "오답: didn't 뒤에 과거형 caught를 또 쓰면 이중 과거로 틀립니다.",
          "오답: didn't 뒤에는 -ing를 쓰지 않습니다.",
          "오답: didn't 뒤에 -es를 붙인 현재형은 올 수 없습니다.",
          "정답: didn't(조동사 과거 부정) 뒤에는 항상 동사원형 catch가 옵니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Yesterday I ___ a warm jacket at the mall.",
        "choices": [
          "bought",
          "buyed",
          "buy",
          "buying"
        ],
        "answer": 0,
        "explain": "buy의 과거형은 불규칙 변화인 bought입니다.",
        "choiceNotes": [
          "정답: Yesterday(어제) 과거 시점이고 buy의 불규칙 과거형은 bought입니다.",
          "오답: buy는 규칙동사가 아니므로 buyed는 없는 단어입니다.",
          "오답: buy는 현재형이라 어제(Yesterday)와 시제가 안 맞습니다.",
          "오답: buying만으로는 과거 시제 술어가 될 수 없습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  This street market is ___ than the mall.",
        "choices": [
          "cheap",
          "cheaper",
          "cheapest",
          "more cheap"
        ],
        "answer": 1,
        "explain": "than으로 둘을 비교하며, 짧은 형용사 cheap의 비교급은 cheaper입니다.",
        "choiceNotes": [
          "오답: 뒤에 than이 있어 비교급 형태가 필요합니다.",
          "정답: 짧은 형용사 cheap + -er = cheaper가 비교급 정답입니다.",
          "오답: cheapest는 '가장 싼' 최상급(the cheapest)이라 than과 못 씁니다.",
          "오답: 1음절 짧은 형용사 cheap에는 more를 붙이지 않습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  I ___ just browsing right now, thank you.",
        "choices": [
          "is",
          "do",
          "am",
          "are"
        ],
        "answer": 2,
        "explain": "주어 I의 현재진행형(be + -ing)이므로 am이 알맞습니다.",
        "choiceNotes": [
          "오답: is는 he/she/it 등 3인칭 단수 주어용입니다.",
          "오답: 현재진행형(be + -ing) 자리라 조동사 do는 틀립니다.",
          "정답: 주어 I와 짝을 이루는 Be동사 현재형은 am입니다.",
          "오답: are는 you/we/they·복수 주어용입니다."
        ]
      }
    ],
    "grammarTree": [
      {
        "stage": "1단계",
        "title": "기본 어순과 문장 뼈대 (Be동사 vs 일반동사)",
        "whyFirst": "영어는 '주어 + 동사 + 목적어' 순서만 잡아도 뜻이 통하고, 상태(Be)와 행동(Do)을 구분해야 질문·부정이 안 헷갈립니다.",
        "branches": [
          {
            "title": "기본 어순 S + V + O",
            "formula": "I want a coffee.",
            "point": "누가(S) → 한다(V) → 무엇을(O) 순서로 배열합니다.",
            "example": "I need a medium size.",
            "exampleMeaning": "중간 사이즈가 필요해요."
          },
          {
            "title": "상태·위치 질문 (Be동사)",
            "formula": "Am / Are / Is + S + ...?",
            "point": "위치·가격·신분·상태를 물을 때 씁니다.",
            "example": "Is the fitting room on the second floor?",
            "exampleMeaning": "탈의실이 2층에 있나요?"
          },
          {
            "title": "행동·습관 질문 (Do / Does)",
            "formula": "Do / Does + S + 동사원형 ...?",
            "point": "주어가 3인칭 단수(he/she/it/this dish)면 Does + 동사원형.",
            "example": "Does this dish contain peanuts?",
            "exampleMeaning": "이 요리에 땅콩이 들어가나요?"
          }
        ]
      },
      {
        "stage": "2단계",
        "title": "핵심 시제 (지금 진행 · 이미 끝난 과거 · 미래)",
        "whyFirst": "언제 일어난 일인지만 정확히 말해도 일상·쇼핑·여행 대화가 훨씬 자연스러워집니다.",
        "branches": [
          {
            "title": "지금 하는 중 (현재진행)",
            "formula": "S + am/are/is + 동사-ing",
            "point": "방금 둘러보거나 기다리는 '지금 순간'을 나타냅니다.",
            "example": "I am just browsing right now, thank you.",
            "exampleMeaning": "지금은 그냥 둘러보는 중이에요, 감사합니다."
          },
          {
            "title": "끝난 일 (과거형 규칙·불규칙)",
            "formula": "규칙: -ed  |  buy→bought, go→went, eat→ate",
            "point": "didn't 뒤에는 반드시 동사원형으로 되돌립니다.",
            "example": "Yesterday I bought a warm jacket.",
            "exampleMeaning": "어제 따뜻한 재킷을 샀어요."
          },
          {
            "title": "앞으로 할 일 (미래)",
            "formula": "will / be going to + 동사원형",
            "point": "즉석 결정은 I'll, 미리 정한 계획은 I'm going to.",
            "example": "I'll take this one, please.",
            "exampleMeaning": "이걸로 할게요."
          }
        ]
      },
      {
        "stage": "3단계",
        "title": "공손한 질문 · 부정 · 부탁 확장",
        "whyFirst": "직설적인 명령문(Give me...) 대신 부드러운 부탁을 써야 가게·식당에서 호감 있게 통합니다.",
        "branches": [
          {
            "title": "정중한 주문 (I'd like)",
            "formula": "I'd like + 명사 / to + 동사원형, please.",
            "point": "I want보다 훨씬 공손한 기본 주문 문장입니다.",
            "example": "I'd like a coffee, please.",
            "exampleMeaning": "커피 한 잔 부탁드립니다."
          },
          {
            "title": "부탁·도움 요청 (Could / Would you)",
            "formula": "Could you + 동사원형?  |  Would you mind + -ing?",
            "point": "Would you mind 뒤는 항상 동명사(-ing)가 옵니다.",
            "example": "Would you mind closing the door?",
            "exampleMeaning": "문 좀 닫아 주시겠어요?"
          },
          {
            "title": "못 알아들었을 때 · 부정",
            "formula": "didn't + 동사원형",
            "point": "상대 말을 놓쳤을 때 catch를 써서 부드럽게 재요청.",
            "example": "Sorry, I didn't catch that.",
            "exampleMeaning": "죄송한데 잘 못 들었어요."
          }
        ]
      },
      {
        "stage": "4단계",
        "title": "수량 · 가격 · 크기 비교 연결",
        "whyFirst": "시장·쇼핑에서는 몇 개인지, 얼마인지, 둘 중 무엇이 더 싼지 비교할 줄 알아야 합니다.",
        "branches": [
          {
            "title": "셀 수 있는 것 vs 없는 것",
            "formula": "How many + 복수명사  |  How much + 불가산명사",
            "point": "사과는 many/few, 설탕·물·가격은 much/little.",
            "example": "How many apples do you want?",
            "exampleMeaning": "사과 몇 개 드릴까요?"
          },
          {
            "title": "적은 양 표현",
            "formula": "a few + 복수명사  |  a little + 불가산명사",
            "point": "주문할 때 설탕·얼음을 '조금만' 요청할 때 필수.",
            "example": "Just a little sugar in my tea, please.",
            "exampleMeaning": "차에 설탕 조금만 넣어 주세요."
          },
          {
            "title": "비교급과 최상급",
            "formula": "짧은 형용사 + -er/-est  |  more/most + 긴 형용사",
            "point": "than 앞에서 둘을 비교합니다 (cheap → cheaper).",
            "example": "This street market is cheaper than the mall.",
            "exampleMeaning": "이 재래시장이 쇼핑몰보다 더 저렴해요."
          }
        ]
      },
      {
        "stage": "5단계",
        "title": "상황별 실전 문장 조립 (일상·시장·쇼핑·식당)",
        "whyFirst": "1~4단계 뼈대에 상황별 단어만 갈아 끼우면 40개 이상의 실전 문장이 즉시 완성됩니다.",
        "branches": [
          {
            "title": "시장 · 흥정 패턴",
            "formula": "Can you give me a small discount?",
            "point": "잔돈(change), 잘 익은(ripe) 단어와 결합.",
            "example": "Do you have change for a twenty-dollar bill?",
            "exampleMeaning": "20달러짜리 잔돈 있으세요?"
          },
          {
            "title": "쇼핑 · 탈의실·교환",
            "formula": "It's a bit tight/loose around the shoulders.",
            "point": "fitting room, gift receipt로 교환까지 한 번에.",
            "example": "Could I get a gift receipt, please?",
            "exampleMeaning": "선물용 영수증(가격 가린 영수증) 주시겠어요?"
          },
          {
            "title": "식당 · 주문·포장·더치페이",
            "formula": "Could we split the bill / get a box to go?",
            "point": "알레르기(shellfish), 맵기(mild) 사전 확인 필수.",
            "example": "Could I get a box to go, please?",
            "exampleMeaning": "남은 음식 담을 포장 상자 하나 주실래요?"
          }
        ]
      }
    ]
  },
  "ko": {
    "id": "ko",
    "title": "한국어",
    "titleVi": "Tiếng Hàn",
    "titleEn": "Korean",
    "ttsLang": "ko-KR",
    "phrases": {
      "conv": [
        {
          "text": "안녕하세요, 요즘 어떻게 지내세요?",
          "pron": "Annyeonghaseyo, yojeum eotteoke jinaeseyo? (An-nhiông-ha-xê-yô, yô-chưm o-tto-khê chi-ne-xê-yô?)",
          "ko": "오랜만에 만났을 때 쓰는 정중한 안부 인사입니다.",
          "vi": "Xin chào, dạo này bạn thế nào ạ?",
          "en": "Hello, how have you been lately?"
        },
        {
          "text": "조금만 천천히 말씀해 주시겠어요?",
          "pron": "Jogeumman cheoncheonhi malsseumhae jusigesseoyo? (Chô-gưm-man chon-chon-hi mal-ssưm-he chu-xi-gêt-sso-yô?)",
          "ko": "상대 말이 빠를 때 공손하게 속도를 낮춰 달라고 부탁할 때 씁니다.",
          "vi": "Bạn có thể nói chậm hơn một chút được không ạ?",
          "en": "Could you speak a little more slowly, please?"
        },
        {
          "text": "죄송한데, 다시 한 번만 말씀해 주세요.",
          "pron": "Joesonghande, dasi han beonman malsseumhae juseyo. (Chuê-xông-han-đê, đa-xi han bon-man mal-ssưm-he chu-xê-yô.)",
          "ko": "잘 못 들었을 때 자연스럽게 되묻는 표현입니다.",
          "vi": "Xin lỗi, bạn nhắc lại giúp tôi một lần nữa nhé.",
          "en": "Excuse me, please say that one more time."
        },
        {
          "text": "가장 가까운 지하철역이 어디예요?",
          "pron": "Gajang gakkaun jihacheolyeogi eodiyeyo? (Ga-chang ga-kka-un chi-ha-chol-yo-gi o-đi-yê-yô?)",
          "ko": "길을 물을 때 가장 자주 쓰는 기본 질문입니다.",
          "vi": "Ga tàu điện ngầm gần nhất ở đâu vậy ạ?",
          "en": "Where is the nearest subway station?"
        },
        {
          "text": "여기 와이파이 비밀번호 알려 주실 수 있어요?",
          "pron": "Yeogi waipai bimilbeonho allyeo jusil su isseoyo? (Yo-gi wa-i-pha-i bi-mil-bon-hô al-lyo chu-xil su it-sso-yô?)",
          "ko": "카페나 식당에서 와이파이를 물을 때 씁니다.",
          "vi": "Bạn có thể cho tôi biết mật khẩu Wi-Fi ở đây không?",
          "en": "Could you tell me the Wi-Fi password here?"
        },
        {
          "text": "지금 가는 중이에요. 10분 정도 걸려요.",
          "pron": "Jigeum ganeun jungieyo. Sipbun jeongdo geollyeoyo. (Chi-gưm ga-nưn chung-i-ê-yô. Xip-bun chong-đô gol-lyo-yô.)",
          "ko": "약속 장소로 이동 중임을 알릴 때 씁니다.",
          "vi": "Tôi đang trên đường đến. Mất khoảng 10 phút nữa ạ.",
          "en": "I'm on my way now. It'll take about 10 minutes."
        },
        {
          "text": "늦어서 정말 죄송해요. 차가 많이 막혔어요.",
          "pron": "Neujeoseo jeongmal joesonghaeyo. Chaga mani makyeosseoyo. (Nư-cho-xo chong-mal chuê-xông-he-yô. Cha-ga ma-ni ma-khyot-sso-yô.)",
          "ko": "지각했을 때 이유와 함께 정중히 사과하는 말입니다.",
          "vi": "Xin lỗi rất nhiều vì đến muộn. Đường kẹt xe quá ạ.",
          "en": "I'm really sorry I'm late. Traffic was heavy."
        },
        {
          "text": "도와주셔서 정말 감사합니다.",
          "pron": "Dowajusyeoseo jeongmal gamsahamnida. (Đô-wa-chu-xyo-xo chong-mal gam-xa-ham-ni-đa.)",
          "ko": "도움을 받았을 때 격식을 갖춰 감사할 때 씁니다.",
          "vi": "Cảm ơn bạn rất nhiều vì đã giúp đỡ tôi.",
          "en": "Thank you very much for helping me."
        },
        {
          "text": "오늘 날씨 정말 좋네요!",
          "pron": "Oneul nalssi jeongmal jonneyo! (Ô-nưl nal-ssi chong-mal chôn-nê-yô!)",
          "ko": "가볍게 대화를 시작하는 스몰토크 표현입니다.",
          "vi": "Thời tiết hôm nay đẹp quá!",
          "en": "The weather is really nice today!"
        },
        {
          "text": "조만간 또 연락하고 커피 한잔해요.",
          "pron": "Jomangan tto yeollakago keopi hanjanhaeyo. (Chô-man-gan ttô yol-la-kha-gô kho-phi han-chan-he-yô.)",
          "ko": "헤어질 때 다정하게 다음 만남을 기약하는 말입니다.",
          "vi": "Hôm nào lại liên lạc rồi đi uống cà phê nhé.",
          "en": "Let's keep in touch and grab coffee soon."
        }
      ],
      "market": [
        {
          "text": "사장님, 이거 얼마예요?",
          "pron": "Sajangnim, igeo eolmayeyo? (Xa-chang-nim, i-go ol-ma-yê-yô?)",
          "ko": "전통시장이나 가게 주인에게 가격을 물을 때 쓰는 친근한 표현입니다.",
          "vi": "Chủ quán ơi, cái này bao nhiêu tiền ạ?",
          "en": "Excuse me, how much is this?"
        },
        {
          "text": "사과 한 봉지에 오천 원이에요?",
          "pron": "Sagwa han bongjie ocheon wonieyo? (Xa-gwa han bông-chi-ê ô-chon wo-ni-ê-yô?)",
          "ko": "묶음이나 봉지 단위 가격을 확인할 때 씁니다.",
          "vi": "Một túi táo giá 5.000 won phải không ạ?",
          "en": "Is one bag of apples 5,000 won?"
        },
        {
          "text": "두 개 사면 조금 깎아 주실 수 있어요?",
          "pron": "Du gae samyeon jogeum kkakka jusil su isseoyo? (Đu ge xa-myon chô-gưm kka-kka chu-xil su it-sso-yô?)",
          "ko": "여러 개 구매하며 부담 없이 에누리를 요청할 때 씁니다.",
          "vi": "Mua hai cái thì bác bớt giá một chút được không ạ?",
          "en": "If I buy two, could you give me a small discount?"
        },
        {
          "text": "하나만 먹어 봐도 될까요?",
          "pron": "Hanaman meogeo bwado doelkkayo? (Ha-na-man mo-go bwa-đô đuêl-kka-yô?)",
          "ko": "과일이나 반찬을 시식해 보고 싶을 때 씁니다.",
          "vi": "Tôi ăn thử một miếng được không ạ?",
          "en": "May I taste one?"
        },
        {
          "text": "싱싱한 걸로 골라 주세요.",
          "pron": "Singsinghan geollo golla juseyo. (Xing-xing-han gol-lô gôl-la chu-xê-yô.)",
          "ko": "신선한 상품을 골라 달라고 부탁하는 표현입니다.",
          "vi": "Bác chọn giúp tôi những quả tươi nhé.",
          "en": "Please pick fresh ones for me."
        },
        {
          "text": "현금으로 하면 더 싸게 해 주세요?",
          "pron": "Hyeongeumeuro hamyeon deo ssage hae juseyo? (Hyon-gưm-ư-rô ha-myon đo ssa-gê he chu-xê-yô?)",
          "ko": "시장에서 현금 결제 할인이 있는지 물어볼 때 씁니다.",
          "vi": "Trả bằng tiền mặt thì có được giảm giá thêm không ạ?",
          "en": "Is it cheaper if I pay in cash?"
        },
        {
          "text": "계좌이체도 되나요?",
          "pron": "Gyejwaichedo doenayo? (Gyê-chwa-i-chê-đô đuê-na-yô?)",
          "ko": "한국 시장에서 매우 흔한 계좌이체 가능 여부를 묻습니다.",
          "vi": "Chuyển khoản ngân hàng được không ạ?",
          "en": "Can I pay by bank transfer?"
        },
        {
          "text": "이건 따로 담아 주세요.",
          "pron": "Igeon ttaro dama juseyo. (I-gon tta-rô đa-ma chu-xê-yô.)",
          "ko": "깨지거나 물기가 있는 물건을 따로 봉투에 담아 달라고 할 때 씁니다.",
          "vi": "Cái này bác bỏ riêng túi giúp tôi nhé.",
          "en": "Please bag this separately."
        },
        {
          "text": "오만 원짜리 거스름돈 있으세요?",
          "pron": "Oman wonjjari geoseureumdon isseuseyo? (Ô-man won-jja-ri go-xư-rưm-đôn it-ssư-xê-yô?)",
          "ko": "큰 지폐를 내기 전 잔돈이 있는지 확인합니다.",
          "vi": "Bác có tiền lẻ thối lại tờ 50.000 won không ạ?",
          "en": "Do you have change for a 50,000-won bill?"
        },
        {
          "text": "서비스로 조금만 더 넣어 주세요!",
          "pron": "Seobiseuro jogeumman deo neoeo juseyo! (Xo-bi-xư-rô chô-gưm-man đo no-o chu-xê-yô!)",
          "ko": "한국 전통시장 특유의 '덤'을 웃으며 부탁하는 표현입니다.",
          "vi": "Bác cho thêm chút làm quà khuyến mãi nhé!",
          "en": "Could you toss in a little extra as a bonus?"
        }
      ],
      "shopping": [
        {
          "text": "그냥 구경하는 중이에요. 감사합니다.",
          "pron": "Geunyang gugyeonghaneun jungieyo. Gamsahamnida. (Gư-nhang gu-gyong-ha-nưn chung-i-ê-yô. Gam-xa-ham-ni-đa.)",
          "ko": "직원이 말을 걸었을 때 부담 없이 둘러보겠다고 답합니다.",
          "vi": "Tôi chỉ xem qua thôi ạ. Cảm ơn bạn.",
          "en": "I'm just browsing, thank you."
        },
        {
          "text": "이 옷 중간 사이즈 있어요?",
          "pron": "I ot junggan saijeu isseoyo? (I ôt chung-gan xa-i-chư it-sso-yô?)",
          "ko": "원하는 치수(스몰/미디엄/라지)를 물어볼 때 씁니다.",
          "vi": "Áo này có cỡ vừa (M) không ạ?",
          "en": "Do you have this in a medium?"
        },
        {
          "text": "피팅룸이 어디에 있어요?",
          "pron": "Pitingnumi eodie isseoyo? (Phi-thing-rum-i o-đi-ê it-sso-yô?)",
          "ko": "옷을 입어 볼 탈의실 위치를 묻는 표현입니다.",
          "vi": "Phòng thử đồ ở đâu ạ?",
          "en": "Where is the fitting room?"
        },
        {
          "text": "조금 작은 것 같아요. 한 치수 큰 거 주세요.",
          "pron": "Jogeum jageun geot gatayo. Han chisu keun geo juseyo. (Chô-gưm cha-gưn got ga-tha-yô. Han chi-xu khưn go chu-xê-yô.)",
          "ko": "입어 본 뒤 더 큰 사이즈를 요청할 때 씁니다.",
          "vi": "Hơi chật một chút ạ. Cho tôi cỡ lớn hơn một số nhé.",
          "en": "It feels a bit small. Could I try one size bigger?"
        },
        {
          "text": "다른 색깔도 있나요?",
          "pron": "Dareun saekkkaldo innayo? (Đa-rưn xek-kkal-đô in-na-yô?)",
          "ko": "같은 디자인의 다른 색상을 찾을 때 씁니다.",
          "vi": "Còn màu nào khác không ạ?",
          "en": "Do you have other colors too?"
        },
        {
          "text": "이거 할인되는 상품인가요?",
          "pron": "Igeo harindoeneun sangpumingayo? (I-go ha-rin-đuê-nưn xang-phu-min-ga-yô?)",
          "ko": "세일 적용 여부를 확인할 때 씁니다.",
          "vi": "Món này có được giảm giá không ạ?",
          "en": "Is this item on sale?"
        },
        {
          "text": "교환이나 환불은 며칠 안에 가능한가요?",
          "pron": "Gyohwanina hwanbureun myeochil ane ganeunghangayo? (Gyô-hwa-ni-na hwan-bu-rưn myo-chil a-nê ga-nưng-han-ga-yô?)",
          "ko": "구매 후 교환·환불 기한을 확인합니다.",
          "vi": "Trong vòng mấy ngày thì được đổi hoặc trả hàng ạ?",
          "en": "How many days do I have for an exchange or refund?"
        },
        {
          "text": "카드로 계산할게요. 봉투는 필요 없어요.",
          "pron": "Kadeuro gyesanhalgeyo. Bongtuneun piryo eopseoyo. (Kha-đư-rô gyê-xan-hal-gê-yô. Bông-thu-nưn phi-ryô op-sso-yô.)",
          "ko": "결제 수단과 쇼핑백 거절을 한 번에 말할 때 씁니다.",
          "vi": "Tôi thanh toán bằng thẻ nhé. Không cần túi đâu ạ.",
          "en": "I'll pay by card. I don't need a bag."
        },
        {
          "text": "영수증 주세요. 선물할 거라 가격은 빼 주세요.",
          "pron": "Yeongsujeung juseyo. Seonmulhal geora gagyeogeun ppae juseyo. (Yong-xu-chưng chu-xê-yô. Xon-mul-hal go-ra ga-gyo-gưn ppe chu-xê-yô.)",
          "ko": "영수증과 선물 포장 시 가격표 제거를 부탁합니다.",
          "vi": "Cho tôi xin hóa đơn nhé. Vì làm quà tặng nên bỏ giúp phần giá ạ.",
          "en": "Receipt please. It's a gift, so please remove the price tag."
        },
        {
          "text": "택스 리펀(세금 환급) 영수증 발급되나요?",
          "pron": "Taekseu ripeon yeongsujeung balgeupdoenayo? (Thek-xư ri-phon yong-xu-chưng bal-gưp-đuê-na-yô?)",
          "ko": "외국인 방문객이 부가세 환급을 물을 때 유용합니다.",
          "vi": "Ở đây có xuất hóa đơn hoàn thuế không ạ?",
          "en": "Can you issue a tax-refund receipt?"
        }
      ],
      "dining": [
        {
          "text": "두 명이에요. 자리 있어요?",
          "pron": "Du myeongieyo. Jari isseoyo? (Đu myong-i-ê-yô. Cha-ri it-sso-yô?)",
          "ko": "식당에 들어가 인원수와 빈자리를 묻는 기본 표현입니다.",
          "vi": "Chúng tôi có hai người. Còn bàn trống không ạ?",
          "en": "Two people, please. Do you have a table?"
        },
        {
          "text": "여기 제일 잘 나가는 메뉴가 뭐예요?",
          "pron": "Yeogi jeil jal naganeun menyuga mwoyeyo? (Yo-gi chê-il chal na-ga-nưn mê-nhu-ga mwo-yê-yô?)",
          "ko": "인기 메뉴를 추천받을 때 자연스럽게 쓰는 말입니다.",
          "vi": "Ở đây món nào bán chạy nhất ạ?",
          "en": "What is the most popular dish here?"
        },
        {
          "text": "덜 맵게 해 주실 수 있어요?",
          "pron": "Deol maepge hae jusil su isseoyo? (Đol mep-gê he chu-xil su it-sso-yô?)",
          "ko": "매운 정도를 줄여 달라고 요청할 때 씁니다.",
          "vi": "Làm ít cay giúp tôi được không ạ?",
          "en": "Could you make it less spicy?"
        },
        {
          "text": "저는 돼지고기를 못 먹어요. 이거에 들어가나요?",
          "pron": "Jeoneun dwaejigogireul mot meogeoyo. Igeoe deureoganayo? (Cho-nưn đuê-chi-gô-gi-rưl môt mo-go-yô. I-go-ê đư-ro-ga-na-yô?)",
          "ko": "식단 제한이나 특정 재료를 확인할 때 씁니다.",
          "vi": "Tôi không ăn được thịt heo. Món này có thịt heo không ạ?",
          "en": "I can't eat pork. Does this dish contain any?"
        },
        {
          "text": "땅콩 알레르기가 있어요. 꼭 빼 주세요.",
          "pron": "Ttangkong allereugiga isseoyo. Kkok ppae juseyo. (Ttang-không al-lê-rư-gi-ga it-sso-yô. Kkôk ppe chu-xê-yô.)",
          "ko": "알레르기 유발 재료를 확실히 빼 달라고 부탁합니다.",
          "vi": "Tôi bị dị ứng đậu phộng. Làm ơn bỏ ra giúp tôi nhé.",
          "en": "I have a peanut allergy. Please leave it out."
        },
        {
          "text": "여기 물 좀 더 주세요. 반찬 리필도 돼요?",
          "pron": "Yeogi mul jom deo juseyo. Banchan ripildo dwaeyo? (Yo-gi mul chôm đo chu-xê-yô. Ban-chan ri-phil-đô đuê-yô?)",
          "ko": "한국 식당에서 물과 기본 반찬 추가를 요청하는 표현입니다.",
          "vi": "Cho tôi xin thêm nước nhé. Có thêm đồ ăn kèm được không ạ?",
          "en": "More water, please. Can we refill the side dishes?"
        },
        {
          "text": "고수는 빼고 주세요.",
          "pron": "Gosuneun ppaego juseyo. (Gô-xu-nưn ppe-gô chu-xê-yô.)",
          "ko": "원하지 않는 향신료나 재료를 뺄 때 쓰는 간단한 문장입니다.",
          "vi": "Cho tôi không bỏ rau mùi (ngò rí) nhé.",
          "en": "No cilantro, please."
        },
        {
          "text": "사장님, 여기 계산할게요!",
          "pron": "Sajangnim, yeogi gyesanhalgeyo! (Xa-chang-nim, yo-gi gyê-xan-hal-gê-yô!)",
          "ko": "식사를 마치고 계산을 요청할 때 씁니다.",
          "vi": "Chủ quán ơi, cho tôi tính tiền ở đây nhé!",
          "en": "Excuse me, we'd like to pay now!"
        },
        {
          "text": "따로 계산해도 될까요?",
          "pron": "Ttaro gyesanhaedo doelkkayo? (Tta-rô gyê-xan-he-đô đuêl-kka-yô?)",
          "ko": "각자 더치페이로 결제할 때 물어봅니다.",
          "vi": "Chúng tôi thanh toán riêng được không ạ?",
          "en": "Can we pay separately?"
        },
        {
          "text": "정말 맛있게 잘 먹었습니다! 남은 건 포장해 주세요.",
          "pron": "Jeongmal masitge jal meogeotseumnida! Nameun geon pojanghae juseyo. (Chong-mal ma-xit-gê chal mo-got-ssưm-ni-đa! Na-mưn gon phô-chang-he chu-xê-yô.)",
          "ko": "만족스러운 식사 인사 후 남은 음식을 포장 요청합니다.",
          "vi": "Ăn rất ngon ạ! Phần còn lại gói mang về giúp tôi nhé.",
          "en": "That was delicious! Please pack the leftovers to go."
        }
      ]
    },
    "grammar": [
      {
        "title": "1. 해요체 기본 (-아요 / -어요)",
        "pattern": "양성 모음(ㅏ,ㅗ) + -아요  |  음성 모음(그 외) + -어요  |  하다 → 해요",
        "explainKo": "일상에서 가장 많이 쓰는 공손한 말투입니다. 어간 끝 모음이 ㅏ·ㅗ이면 -아요, 그 외에는 -어요, '하다'는 '해요'로 바꿉니다.",
        "explainVi": "Đuôi câu lịch sự thông dụng nhất hằng ngày (-아요/-어요). Nếu nguyên âm cuối là ㅏ/ㅗ thì cộng -아요, còn lại cộng -어요, riêng 하다 chuyển thành 해요.",
        "explainEn": "The standard polite ending for everyday speech. Use -아요 after ㅏ/ㅗ stems, -어요 after other vowels, and 해요 for 하다 verbs.",
        "examples": [
          {
            "text": "가요. / 사요.",
            "ko": "가다 → 가요, 사다 → 사요 (모음 축약).",
            "vi": "Đi. / Mua.",
            "en": "Go. / Buy."
          },
          {
            "text": "먹어요. / 읽어요.",
            "ko": "먹다 → 먹어요, 읽다 → 읽어요.",
            "vi": "Ăn. / Đọc.",
            "en": "Eat. / Read."
          },
          {
            "text": "공부해요. / 주문해요.",
            "ko": "공부하다 → 공부해요, 주문하다 → 주문해요.",
            "vi": "Học bài. / Gọi món.",
            "en": "Study. / Order."
          }
        ]
      },
      {
        "title": "2. 주격·목적격 조사 (은/는 · 이/가 · 을/를)",
        "pattern": "받침 O: 은 / 이 / 을  |  받침 X: 는 / 가 / 를",
        "explainKo": "은/는은 화제·대조, 이/가는 주어 강조·새 정보, 을/를은 목적어에 붙입니다. 앞 글자의 받침 유무로 형태가 결정됩니다.",
        "explainVi": "은/는 chỉ chủ đề hoặc đối chiếu; 이/가 nhấn mạnh chủ ngữ; 을/를 gắn vào tân ngữ. Chọn dạng dựa theo âm tiết trước có phụ âm cuối (batchim) hay không.",
        "explainEn": "Particles mark roles: topic/contrast (은/는), subject (이/가), and object (을/를). Selection depends on whether the preceding syllable ends in a consonant.",
        "examples": [
          {
            "text": "저는 돼지고기를 못 먹어요.",
            "ko": "저(받침 X) + 는, 돼지고기(받침 X) + 를.",
            "vi": "Tôi không ăn được thịt heo.",
            "en": "I cannot eat pork."
          },
          {
            "text": "이 가방이 더 예뻐요.",
            "ko": "가방(받침 O) + 이.",
            "vi": "Chiếc túi này đẹp hơn.",
            "en": "This bag is prettier."
          },
          {
            "text": "물하고 밥을 주세요.",
            "ko": "밥(받침 O) + 을.",
            "vi": "Cho tôi xin nước và cơm.",
            "en": "Please give me water and rice."
          }
        ]
      },
      {
        "title": "3. 장소 조사 (에 vs 에서)",
        "pattern": "존재·이동: 명사 + 에  |  동작 발생: 명사 + 에서",
        "explainKo": "어디에 '있다/없다/가다/오다'처럼 정적 위치나 목적지는 '에', 그곳에서 밥을 먹거나 쇼핑하는 등 '동작이 일어나는 곳'은 '에서'를 씁니다.",
        "explainVi": "Dùng 에 khi nói nơi tồn tại hoặc điểm đến (có/không có, đi/đến). Dùng 에서 khi nói nơi diễn ra một hành động (ăn, mua, học).",
        "explainEn": "Use 에 for existence (있다/없다) and destinations (가다/오다). Use 에서 for the location where an action takes place.",
        "examples": [
          {
            "text": "화장실이 이층에 있어요.",
            "ko": "단순 위치(있다)이므로 '에'.",
            "vi": "Nhà vệ sinh ở tầng hai.",
            "en": "The restroom is on the second floor."
          },
          {
            "text": "시장에서 사과를 샀어요.",
            "ko": "구매라는 동작이 일어나므로 '에서'.",
            "vi": "Tôi đã mua táo ở chợ.",
            "en": "I bought apples at the market."
          },
          {
            "text": "명동에 가고 싶어요.",
            "ko": "이동의 목적지이므로 '에'.",
            "vi": "Tôi muốn đi đến Myeongdong.",
            "en": "I want to go to Myeongdong."
          }
        ]
      },
      {
        "title": "4. 요청과 부탁 (-아/어 주세요)",
        "pattern": "동사 어간 + -아/어 주세요  |  부드러운 질문: -아/어 주실 수 있어요?",
        "explainKo": "상대에게 무엇인가 해 달라고 부탁할 때 씁니다. '명사 + 주세요'는 물건을 달라고 할 때, '동사 + -아/어 주세요'는 행동을 부탁할 때 씁니다.",
        "explainVi": "Dùng 'danh từ + 주세요' khi xin món đồ, và 'động từ + -아/어 주세요' khi nhờ ai đó làm một hành động cho mình.",
        "explainEn": "Use 'noun + 주세요' to ask for an item, and 'verb + -아/어 주세요' to politely request an action.",
        "examples": [
          {
            "text": "덜 맵게 해 주세요.",
            "ko": "하다 → 해 주세요.",
            "vi": "Làm ít cay giúp tôi nhé.",
            "en": "Please make it less spicy."
          },
          {
            "text": "고수는 빼 주세요.",
            "ko": "빼다 → 빼 주세요.",
            "vi": "Bỏ rau mùi ra giúp tôi nhé.",
            "en": "Please leave out the cilantro."
          },
          {
            "text": "천천히 말씀해 주실 수 있어요?",
            "ko": "더 공손하게 가능 여부를 묻는 부탁 표현.",
            "vi": "Bạn có thể nói chậm lại giúp tôi được không?",
            "en": "Could you please speak slowly?"
          }
        ]
      },
      {
        "title": "5. 부정 표현 (안 vs 못)",
        "pattern": "의지·단순 부정: 안 + 동사/형용사  |  불가능 부정: 못 + 동사",
        "explainKo": "'안'은 단순히 안 하거나 그럴 의지가 없을 때, '못'은 알레르기·시간·능력 등 사정 때문에 하고 싶어도 할 수 없을 때 씁니다.",
        "explainVi": "'안' phủ định đơn giản hoặc không muốn làm. '못' phủ định vì không thể làm (do dị ứng, bận, không biết làm).",
        "explainEn": "Use 안 for simple negation or choice. Use 못 when something cannot be done due to circumstances, allergies, or ability.",
        "examples": [
          {
            "text": "오늘은 커피 안 마셔요.",
            "ko": "단순히 선택해서 안 마실 때.",
            "vi": "Hôm nay tôi không uống cà phê.",
            "en": "I'm not drinking coffee today."
          },
          {
            "text": "저는 매운 음식을 못 먹어요.",
            "ko": "먹고 싶어도 못 먹을 때.",
            "vi": "Tôi không ăn được đồ cay.",
            "en": "I can't eat spicy food."
          },
          {
            "text": "아직 결제가 안 됐어요.",
            "ko": "상태 변화가 아직 이루어지지 않았을 때.",
            "vi": "Vẫn chưa thanh toán được.",
            "en": "The payment hasn't gone through yet."
          }
        ]
      },
      {
        "title": "6. 과거형과 희망 (-았/었어요 · -고 싶어요)",
        "pattern": "과거: 동사 어간 + -았/었어요  |  희망: 동사 어간 + -고 싶어요",
        "explainKo": "과거에 일어난 일은 -았/었어요(하다 → 했어요)로, 앞으로 하고 싶은 일은 동사 어간 뒤에 -고 싶어요를 붙여 말합니다.",
        "explainVi": "Hành động đã qua dùng -았/었어요 (하다 → 했어요). Diễn đạt mong muốn làm gì dùng gốc động từ + -고 싶어요.",
        "explainEn": "Add -았/었어요 for past tense (하다 → 했어요) and attach -고 싶어요 to a verb stem to express what you want to do.",
        "examples": [
          {
            "text": "어제 시장에서 과일을 샀어요.",
            "ko": "사다 + -았어요 → 샀어요.",
            "vi": "Hôm qua tôi đã mua trái cây ở chợ.",
            "en": "I bought fruit at the market yesterday."
          },
          {
            "text": "정말 맛있게 잘 먹었어요.",
            "ko": "먹다 + -었어요 → 먹었어요.",
            "vi": "Tôi đã ăn rất ngon.",
            "en": "I really enjoyed the meal."
          },
          {
            "text": "이 티셔츠 입어 보고 싶어요.",
            "ko": "입어 보다 + -고 싶어요.",
            "vi": "Tôi muốn mặc thử chiếc áo thun này.",
            "en": "I want to try on this T-shirt."
          }
        ]
      }
    ],
    "vocabQuiz": [
      {
        "q": "시장에서 '가격을 깎다(할인 요청하다)'와 같은 뜻의 한국어 표현은?",
        "ttsText": "조금 깎아 주실 수 있어요?",
        "choices": [
          "포장하다",
          "깎아 주다",
          "환불하다",
          "추천하다"
        ],
        "answer": 1,
        "explain": "'깎아 주다'는 가격을 조금 낮춰 준다는 시장 필수 표현입니다.",
        "choiceNotes": [
          "오답: '포장하다'는 음식을 싸서 가져가는 것입니다.",
          "정답: '깎아 주다'는 가격을 낮춰 달라고 할 때 쓰는 시장 핵심 표현입니다.",
          "오답: '환불하다'는 이미 산 물건을 돌려주고 돈을 받는 것입니다.",
          "오답: '추천하다'는 좋은 메뉴·상품을 권하는 것입니다."
        ]
      },
      {
        "q": "한국 전통시장에서 물건을 살 때 주인이 덤으로 더 주는 것을 무엇이라고 하나요?",
        "ttsText": "서비스로 조금만 더 넣어 주세요!",
        "choices": [
          "할부",
          "영수증",
          "서비스",
          "세금"
        ],
        "answer": 2,
        "explain": "한국 식당·시장에서는 무료로 추가 제공해 주는 것을 '서비스' 또는 '덤'이라고 부릅니다.",
        "choiceNotes": [
          "오답: '할부'는 카드 금액을 여러 달로 나누어 내는 결제 방식입니다.",
          "오답: '영수증'은 결제 내역을 적은 종이입니다.",
          "정답: 한국 시장·식당에서 무료로 더 주는 것은 '서비스(덤)'라고 합니다.",
          "오답: '세금'은 가격에 붙는 부가가치세 등입니다."
        ]
      },
      {
        "q": "'거스름돈'의 뜻으로 알맞은 것은?",
        "ttsText": "오만 원짜리 거스름돈 있으세요?",
        "choices": [
          "배달료",
          "카드 한도",
          "할인 쿠폰",
          "잔돈(남은 돈)"
        ],
        "answer": 3,
        "explain": "거스름돈은 낸 돈에서 물건값을 빼고 돌려받는 잔돈입니다.",
        "choiceNotes": [
          "오답: '배달료'는 음식을 집까지 보내는 비용입니다.",
          "오답: '카드 한도'는 카드로 쓸 수 있는 최대 금액입니다.",
          "오답: '할인 쿠폰'은 값을 깎아 주는 표입니다.",
          "정답: '거스름돈'은 낸 돈에서 물건값을 빼고 돌려받는 잔돈입니다."
        ]
      },
      {
        "q": "식당에서 '덜 맵게' 해 달라는 말은 어떤 뜻인가요?",
        "ttsText": "덜 맵게 해 주실 수 있어요?",
        "choices": [
          "매운맛을 줄여서",
          "더 짜게",
          "더 뜨겁게",
          "면을 많이"
        ],
        "answer": 0,
        "explain": "'덜'은 정도를 낮추는 부사이며, '덜 맵게'는 평소보다 안 맵게 해 달라는 뜻입니다.",
        "choiceNotes": [
          "정답: '덜 맵게'는 매운 정도를 줄여 달라는 뜻입니다.",
          "오답: '더 짜게'는 소금·간장 맛을 강하게 해 달라는 뜻입니다.",
          "오답: '더 뜨겁게'는 온도를 올려 달라는 뜻입니다.",
          "오답: '면을 많이'는 면 양을 늘려 달라는 뜻입니다."
        ]
      },
      {
        "q": "음식 재료인 '고수'는 베트남어와 영어로 무엇인가요?",
        "ttsText": "고수는 빼고 주세요.",
        "choices": [
          "오이 / cucumber",
          "고수(ngò rí) / cilantro",
          "마늘 / garlic",
          "생강 / ginger"
        ],
        "answer": 1,
        "explain": "고수는 베트남어로 ngò rí(또는 rau mùi), 영어로 cilantro/coriander입니다.",
        "choiceNotes": [
          "오답: 오이는 dưa leo / cucumber입니다.",
          "정답: 고수는 베트남어 ngò rí(북부 rau mùi), 영어 cilantro입니다.",
          "오답: 마늘은 tỏi / garlic입니다.",
          "오답: 생강은 gừng / ginger입니다."
        ]
      },
      {
        "q": "옷 가게에서 '탈의실'을 뜻하는 말로 가장 흔히 쓰이는 것은?",
        "ttsText": "피팅룸이 어디에 있어요?",
        "choices": [
          "계산대",
          "창고",
          "피팅룸",
          "주차장"
        ],
        "answer": 2,
        "explain": "한국 옷 가게에서는 탈의실을 '피팅룸(fitting room)'이라고 많이 부릅니다.",
        "choiceNotes": [
          "오답: 계산대는 돈을 내는 곳입니다.",
          "오답: 창고는 재고 물건을 보관하는 곳입니다.",
          "정답: 한국 옷 가게에서는 탈의실을 주로 '피팅룸'이라고 부릅니다.",
          "오답: 주차장은 차를 세우는 곳입니다."
        ]
      },
      {
        "q": "구매한 물건을 돈으로 돌려받는 것은?",
        "ttsText": "교환이나 환불은 며칠 안에 가능한가요?",
        "choices": [
          "구경",
          "주문",
          "배송",
          "환불"
        ],
        "answer": 3,
        "explain": "교환(exchange)은 다른 물건으로 바꾸는 것, 환불(refund)은 돈으로 돌려받는 것입니다.",
        "choiceNotes": [
          "오답: '구경'은 사지 않고 둘러보기만 하는 것입니다.",
          "오답: '주문'은 음식·상품을 요청하는 것입니다.",
          "오답: '배송'은 물건을 집으로 보내는 것입니다.",
          "정답: '환불'은 구매한 물건을 돌려주고 돈을 다시 받는 것입니다."
        ]
      },
      {
        "q": "각자 먹은 만큼 돈을 나누어 내는 것은?",
        "ttsText": "따로 계산해도 될까요?",
        "choices": [
          "따로 계산",
          "일시불",
          "선불",
          "포장"
        ],
        "answer": 0,
        "explain": "'따로 계산'은 각자 자기 몫을 개별 결제하는 것을 말합니다.",
        "choiceNotes": [
          "정답: '따로 계산'은 각자 먹은 만큼 나누어 결제(더치페이)하는 것입니다.",
          "오답: '일시불'은 한 번에 전액을 내는 것입니다.",
          "오답: '선불'은 먹기·받기 전에 미리 내는 것입니다.",
          "오답: '포장'은 싸서 가져가는 것입니다."
        ]
      },
      {
        "q": "물건이 '싱싱하다'는 어떤 상태일까요?",
        "ttsText": "싱싱한 걸로 골라 주세요.",
        "choices": [
          "오래된 상태",
          "신선한 상태",
          "매우 비싼 상태",
          "무거운 상태"
        ],
        "answer": 1,
        "explain": "'싱싱하다'는 과일·채소·생선 등이 신선하다는 뜻입니다.",
        "choiceNotes": [
          "오답: '오래된 상태'는 신선함과 반대입니다.",
          "정답: '싱싱하다'는 채소·과일·해산물이 신선하다는 뜻입니다.",
          "오답: '매우 비싼 상태'는 가격 표현입니다.",
          "오답: '무거운 상태'는 무게 표현입니다."
        ]
      },
      {
        "q": "'그냥 구경하는 중이에요'의 알맞은 뜻은?",
        "ttsText": "그냥 구경하는 중이에요.",
        "choices": [
          "바로 살게요",
          "교환할 거예요",
          "그냥 둘러보고 있어요",
          "문 닫았나요"
        ],
        "answer": 2,
        "explain": "사지 않고 둘러보기만 할 때 직원에게 정중히 답하는 말입니다.",
        "choiceNotes": [
          "오답: '바로 살게요'는 구매 의사를 밝히는 말입니다.",
          "오답: '교환할 거예요'는 다른 상품으로 바꾸겠다는 말입니다.",
          "정답: 구매 결정 전 편하게 둘러볼 때 '그냥 둘러보고 있어요'와 같은 뜻입니다.",
          "오답: '문 닫았나요'는 영업 종료를 묻는 말입니다."
        ]
      },
      {
        "q": "식당에서 '반찬 리필'은 무엇을 뜻하나요?",
        "ttsText": "반찬 리필도 돼요?",
        "choices": [
          "반찬 취소",
          "반찬 포장",
          "반찬 계산",
          "반찬 추가 요청"
        ],
        "answer": 3,
        "explain": "리필(refill)은 다 먹은 기본 반찬이나 물을 다시 채워 달라는 뜻입니다.",
        "choiceNotes": [
          "오답: '반찬 취소'는 주문을 빼 달라는 말입니다.",
          "오답: '반찬 포장'은 싸서 가져가겠다는 말입니다.",
          "오답: '반찬 계산'은 값을 따로 내겠다는 말입니다.",
          "정답: '반찬 리필'은 다 먹은 반찬을 다시 채워(추가) 달라는 요청입니다."
        ]
      },
      {
        "q": "물건을 사고받는 종이 내역서는?",
        "ttsText": "영수증 주세요.",
        "choices": [
          "영수증",
          "지도",
          "명함",
          "전단지"
        ],
        "answer": 0,
        "explain": "영수증(receipt / hóa đơn)은 결제 내역을 기록한 종이입니다.",
        "choiceNotes": [
          "정답: '영수증'은 결제 내역이 적힌 종이입니다.",
          "오답: '지도'는 길을 안내하는 그림입니다.",
          "오답: '명함'은 이름·연락처를 적은 작은 카드입니다.",
          "오답: '전단지'는 가게 홍보용 종이입니다."
        ]
      }
    ],
    "grammarQuiz": [
      {
        "q": "빈칸에 알맞은 조사는?  이 사과___ 정말 달아요.",
        "choices": [
          "을",
          "를",
          "가",
          "에서"
        ],
        "answer": 2,
        "explain": "사과(받침 X)가 주어 역할을 하므로 주격 조사 '가'가 알맞습니다.",
        "choiceNotes": [
          "오답: '을'은 받침 있는 목적어 뒤에 붙입니다.",
          "오답: '를'은 받침 없는 목적어 뒤라 주어 자리엔 틀립니다.",
          "정답: '사과'는 받침이 없는 주어이므로 주격 조사 '가'가 맞습니다.",
          "오답: '에서'는 동작 장소 조사라 주어 자리에 못 씁니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 조사는?  저는 매운 음식___ 잘 못 먹어요.",
        "choices": [
          "이",
          "에서",
          "에",
          "을"
        ],
        "answer": 3,
        "explain": "음식(받침 O)이 목적어이므로 목적격 조사 '을'이 맞습니다.",
        "choiceNotes": [
          "오답: '이'는 주어 조사라 목적어 '음식' 뒤에 못 씁니다.",
          "오답: '에서'는 장소 조사입니다.",
          "오답: '에'는 시간·위치 조사입니다.",
          "정답: '음식'은 받침이 있는 목적어이므로 '을'이 정답입니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 조사는?  오늘 시장___ 과일을 샀어요.",
        "choices": [
          "에서",
          "로",
          "에",
          "까지"
        ],
        "answer": 0,
        "explain": "과일을 사는 '동작'이 일어난 장소이므로 '에서'를 씁니다.",
        "choiceNotes": [
          "정답: 과일을 '사는 동작'이 일어난 장소이므로 '에서'가 맞습니다.",
          "오답: '로'는 방향·수단 조사입니다.",
          "오답: '에'는 단순 위치·존재('있어요')나 이동 목적지용입니다.",
          "오답: '까지'는 끝 지점·시간을 나타냅니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 조사는?  피팅룸이 2층___ 있어요.",
        "choices": [
          "에서",
          "에",
          "를",
          "은"
        ],
        "answer": 1,
        "explain": "단순 위치·존재('있어요') 앞에는 '에'를 씁니다.",
        "choiceNotes": [
          "오답: '에서'는 동작이 벌어지는 장소에 써서 단순 존재 '있어요'와 어색합니다.",
          "정답: 위치·존재('있어요') 앞에는 '에'를 씁니다.",
          "오답: '를'은 목적격 조사라 장소 뒤에 안 됩니다.",
          "오답: '은'은 받침 없는 '층'에도 안 맞고 주제 조사라 부자연스럽습니다."
        ]
      },
      {
        "q": "동사 '공부하다'의 자연스러운 해요체는?",
        "choices": [
          "공부하아요",
          "공부하어요",
          "공부해요",
          "공부았어요"
        ],
        "answer": 2,
        "explain": "'하다'는 해요체에서 항상 '해요'로 바뀝니다.",
        "choiceNotes": [
          "오답: 한국어에서 '하아요'라는 형태는 쓰지 않습니다.",
          "오답: '하어요'도 틀린 활용입니다.",
          "정답: '~하다' 동사의 해요체는 항상 '~해요'로 바뀝니다.",
          "오답: '공부았어요'는 없는 형태이며 시제도 과거라 틀립니다."
        ]
      },
      {
        "q": "알레르기 때문에 땅콩을 먹을 수 없을 때 가장 알맞은 표현은?",
        "choices": [
          "땅콩 안 먹어요.",
          "땅콩 먹고 싶어요.",
          "땅콩 먹었어요.",
          "땅콩 못 먹어요."
        ],
        "answer": 3,
        "explain": "불가능이나 신체적 제한(알레르기)을 말할 때는 '못'을 씁니다.",
        "choiceNotes": [
          "오답: '안 먹어요'는 취향·단순 거부 느낌이라 알레르기 불가능 의미가 약합니다.",
          "오답: '먹고 싶어요'는 정반대 희망 표현입니다.",
          "오답: '먹었어요'는 이미 먹었다는 과거 표현입니다.",
          "정답: 알레르기처럼 신체적으로 먹을 수 없을 땐 불가능 부정 '못'을 씁니다."
        ]
      },
      {
        "q": "'고수를 빼 주세요'에서 사용된 문법의 뜻은?",
        "choices": [
          "행동 요청·부탁",
          "과거 완료",
          "추측",
          "비교"
        ],
        "answer": 0,
        "explain": "'-아/어 주세요'는 상대에게 특정 행동을 정중히 부탁하는 표현입니다.",
        "choiceNotes": [
          "정답: '-아/어 주세요'는 상대에게 행동을 정중히 부탁·요청할 때 씁니다.",
          "오답: 과거 완료는 '-았/었-' 형태입니다.",
          "오답: 추측은 '-(으)ㄹ 것 같아요' 등입니다.",
          "오답: 비교는 '-보다 더' 형태입니다."
        ]
      },
      {
        "q": "'사다'의 올바른 과거형(해요체)은?",
        "choices": [
          "사었어요",
          "샀어요",
          "사요",
          "살 거예요"
        ],
        "answer": 1,
        "explain": "사다의 어간 '사' + '-았어요'가 축약되어 '샀어요'가 됩니다.",
        "choiceNotes": [
          "오답: '사었어요'는 모음 조화(ㅏ+았) 및 축약이 틀린 표현입니다.",
          "정답: '사-' + '-았어요'가 합쳐져 '샀어요'가 올바른 과거형입니다.",
          "오답: '사요'는 현재형입니다.",
          "오답: '살 거예요'는 미래형입니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  이 재킷을 입어 ___ 싶어요.",
        "choices": [
          "보면",
          "봐서",
          "보고",
          "봤고"
        ],
        "answer": 2,
        "explain": "희망 표현은 동사 어간 + '-고 싶어요'이므로 '입어 보고 싶어요'가 맞습니다.",
        "choiceNotes": [
          "오답: '-보면'은 조건('만약 해 보면')을 나타냅니다.",
          "오답: '-봐서'는 이유·순서를 나타냅니다.",
          "정답: 희망 표현 '-(으)러/-고 싶어요' 규칙에 따라 '보고 싶어요'가 맞습니다.",
          "오답: '-봤고'는 과거 연결이라 '싶어요'와 함께 쓸 수 없습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  조금만 천천히 말씀해 ___ 수 있어요?",
        "choices": [
          "주는",
          "주고",
          "주러",
          "주실"
        ],
        "answer": 3,
        "explain": "정중한 가능 의문문은 '-(으)실 수 있어요?' 형태를 씁니다.",
        "choiceNotes": [
          "오답: '주는'은 현재 수식형이라 '-수 있어요?' 앞에 못 옵니다.",
          "오답: '주고'는 연결형입니다.",
          "오답: '주러'는 목적('주러 가다')을 나타냅니다.",
          "정답: 공손한 가능 질문은 '-(으)실 수 있어요?' → '주실 수 있어요?'입니다."
        ]
      }
    ],
    "grammarTree": [
      {
        "stage": "1단계",
        "title": "기본 어순과 조사 뼈대 (은/는 · 이/가 · 을/를)",
        "whyFirst": "한국어는 동사가 맨 뒤에 오고, 받침 유무에 따른 조사만 익혀도 문장 뜻이 선명해집니다.",
        "branches": [
          {
            "title": "기본 어순 S + O + V",
            "formula": "주어 + 목적어 + 동사(맨 뒤)",
            "point": "영어·베트남어와 반대로 서술어가 항상 끝에 옵니다.",
            "example": "저는 매운 음식을 잘 못 먹어요.",
            "exampleMeaning": "Tôi không ăn được đồ cay."
          },
          {
            "title": "주격·목적격 조사 (받침 규칙)",
            "formula": "받침 O: 은/이/을  |  받침 X: 는/가/를",
            "point": "명사 마지막 글자의 받침 유무만 보면 1초 만에 선택.",
            "example": "이 사과가 정말 달아요.",
            "exampleMeaning": "Quả táo này ngọt thật đấy."
          },
          {
            "title": "해요체 기본 어미",
            "formula": "ㅏ,ㅗ → -아요  |  그 외 → -어요  |  하다 → 해요",
            "point": "누구에게나 무난한 정중한 일상 말투입니다.",
            "example": "매일 한국어를 공부해요.",
            "exampleMeaning": "Tôi học tiếng Hàn mỗi ngày."
          }
        ]
      },
      {
        "stage": "2단계",
        "title": "장소 조사와 시제 (에/에서 · 과거 · 희망)",
        "whyFirst": "어디에 있는지, 어디서 샀는지, 언제 일어났는지 연결하면 일기·대화 문장이 완성됩니다.",
        "branches": [
          {
            "title": "장소 조사 (에 vs 에서)",
            "formula": "위치·이동: 명사+에  |  동작 발생: 명사+에서",
            "point": "'있어요/가요'는 에, '샀어요/먹어요'는 에서.",
            "example": "오늘 시장에서 과일을 샀어요.",
            "exampleMeaning": "Hôm nay tôi đã mua trái cây ở chợ."
          },
          {
            "title": "과거형 (-았/었어요)",
            "formula": "어간 + -았/었어요 (사+았어요 → 샀어요)",
            "point": "이미 끝난 구매·방문·식사 이야기에 씁니다.",
            "example": "어제 백화점에서 옷을 샀어요.",
            "exampleMeaning": "Hôm qua tôi đã mua quần áo ở trung tâm thương mại."
          },
          {
            "title": "희망 표현 (-고 싶어요)",
            "formula": "동사 어간 + -고 싶어요",
            "point": "쇼핑·식당에서 원하는 행동을 부드럽게 말합니다.",
            "example": "이 재킷을 입어 보고 싶어요.",
            "exampleMeaning": "Tôi muốn thử chiếc áo khoác này."
          }
        ]
      },
      {
        "stage": "3단계",
        "title": "부정 (안 vs 못) 과 정중한 부탁",
        "whyFirst": "단순히 안 먹는 것(안)과 알레르기처럼 못 먹는 것(못)을 정확히 구분해야 실수가 없습니다.",
        "branches": [
          {
            "title": "단순·의지 부정 (안)",
            "formula": "안 + 동사/형용사",
            "point": "안 하거나 취향상 피할 때 씁니다.",
            "example": "오늘은 커피 안 마셔요.",
            "exampleMeaning": "Hôm nay tôi không uống cà phê."
          },
          {
            "title": "불가능·제한 부정 (못)",
            "formula": "못 + 동사",
            "point": "알레르기·능력·상황 때문에 불가능할 때 필수.",
            "example": "땅콩 알레르기가 있어서 못 먹어요.",
            "exampleMeaning": "Tôi bị dị ứng đậu phộng nên không ăn được."
          },
          {
            "title": "행동 요청 (-아/어 주세요 · -실 수 있어요?)",
            "formula": "어간 + -아/어 주세요  |  -주실 수 있어요?",
            "point": "식당·시장에서 가장 많이 쓰는 친절한 부탁틀.",
            "example": "조금만 천천히 말씀해 주실 수 있어요?",
            "exampleMeaning": "Bạn có thể nói chậm hơn một chút được không?"
          }
        ]
      },
      {
        "stage": "4단계",
        "title": "시장·쇼핑·식당 핵심 어휘 확장",
        "whyFirst": "한국 특유의 시장·식당 단어(덤·서비스·따로 계산·덜 맵게)를 알면 생활이 훨씬 편합니다.",
        "branches": [
          {
            "title": "가격·계산 어휘",
            "formula": "깎아 주다 · 거스름돈 · 영수증 · 따로 계산",
            "point": "덤으로 주는 것은 '서비스', 돈으로 돌려받는 건 '환불'.",
            "example": "조금만 깎아 주시면 안 될까요?",
            "exampleMeaning": "Bớt cho tôi một chút được không ạ?"
          },
          {
            "title": "맛·재료 조절 어휘",
            "formula": "덜 맵게 · 고수 빼 주세요 · 반찬 리필",
            "point": "부사 '덜'을 붙이면 강도를 부드럽게 줄여 줍니다.",
            "example": "고수를 빼고 덜 맵게 해 주세요.",
            "exampleMeaning": "Cho không ngò rí và ít cay ạ."
          },
          {
            "title": "매장 둘러보기·상태",
            "formula": "그냥 구경하는 중 · 싱싱하다 · 피팅룸",
            "point": "직원 안내에 정중히 답할 때 바로 활용.",
            "example": "그냥 구경하는 중이에요. 감사합니다.",
            "exampleMeaning": "Tôi chỉ đang xem thôi, cảm ơn bạn."
          }
        ]
      },
      {
        "stage": "5단계",
        "title": "상황별 실전 문장 조립",
        "whyFirst": "1~4단계 조사·어미·부탁 패턴에 상황 단어를 넣으면 바로 쓸 수 있습니다.",
        "branches": [
          {
            "title": "시장에서 싱싱한 과일 고르기",
            "formula": "이거 싱싱해요? 얼마예요?",
            "point": "가격 질문 + 서비스(덤) 요청 조합.",
            "example": "이 딸기 싱싱해요? 두 팩에 얼마예요?",
            "exampleMeaning": "Dâu này tươi không? Hai hộp bao nhiêu?"
          },
          {
            "title": "옷 가게 피팅·교환 요청",
            "formula": "피팅룸 어디에 있어요? / 교환 가능해요?",
            "point": "장소 조사(에)와 요청(-아/어 주세요) 결합.",
            "example": "피팅룸이 2층에 있어요? 큰 사이즈로 바꿔 주세요.",
            "exampleMeaning": "Phòng thử ở tầng 2 à? Đổi giúp tôi size lớn hơn."
          },
          {
            "title": "식당 주문·리필·결제",
            "formula": "명사 + 주세요  |  따로 계산해 주세요",
            "point": "영수증·따로 계산·포장 표현 마무리.",
            "example": "반찬 좀 리필해 주시고 영수증도 주세요.",
            "exampleMeaning": "Cho thêm món phụ và cho tôi hóa đơn nhé."
          }
        ]
      }
    ]
  },
  "vi": {
    "id": "vi",
    "title": "베트남어",
    "titleVi": "Tiếng Việt",
    "titleEn": "Vietnamese",
    "ttsLang": "vi-VN",
    "phrases": {
      "conv": [
        {
          "text": "Xin chào, dạo này bạn khỏe không?",
          "pron": "씬 짜오, 야오 나이 반 쾌 콩?",
          "ko": "안녕하세요, 요즘 잘 지내세요?",
          "vi": "Câu chào hỏi thân thiện khi gặp lại bạn bè hoặc người quen.",
          "en": "Hello, how have you been lately?"
        },
        {
          "text": "Bạn nói chậm hơn một chút được không?",
          "pron": "반 노이 쩜 헌 못 쭛 득 콩?",
          "ko": "조금만 더 천천히 말씀해 주시겠어요?",
          "vi": "Nhờ người đối diện nói chậm lại một chút.",
          "en": "Could you speak a little more slowly?"
        },
        {
          "text": "Xin lỗi, tôi chưa nghe rõ. Bạn nhắc lại nhé.",
          "pron": "씬 로이, 또이 쯔어 응에 로. 반 냑 라이 네.",
          "ko": "죄송해요, 잘 못 들었어요. 다시 말씀해 주세요.",
          "vi": "Xin người khác lặp lại khi bạn chưa nghe kịp.",
          "en": "Sorry, I didn't hear clearly. Please say that again."
        },
        {
          "text": "Cho tôi hỏi nhà vệ sinh ở đâu ạ?",
          "pron": "쪼 또이 호이 냐 베 씬 어 더우 아?",
          "ko": "실례지만 화장실이 어디에 있나요?",
          "vi": "Hỏi đường đi đến nhà vệ sinh một cách lịch sự.",
          "en": "Excuse me, where is the restroom?"
        },
        {
          "text": "Ở đây có mật khẩu Wi-Fi không ạ?",
          "pron": "어 더이 꺼 멋 커우 와이파이 콩 아?",
          "ko": "여기 와이파이 비밀번호가 있나요?",
          "vi": "Hỏi mật khẩu Wi-Fi ở quán cà phê hoặc nhà hàng.",
          "en": "Do you have the Wi-Fi password here?"
        },
        {
          "text": "Tôi đang trên đường đến, khoảng 10 phút nữa tới.",
          "pron": "또이 당 쩬 드엉 덴, 콰앙 므어이 풋 느어 떠이.",
          "ko": "가는 중이에요, 10분쯤 뒤에 도착해요.",
          "vi": "Báo cho người hẹn biết bạn sắp tới nơi.",
          "en": "I'm on my way, I'll arrive in about 10 minutes."
        },
        {
          "text": "Xin lỗi tôi đến trễ, đường kẹt xe quá.",
          "pron": "씬 로이 또이 덴 쩨, 드엉 껫 쎄 꾸아.",
          "ko": "늦어서 죄송해요, 차가 너무 막혔어요.",
          "vi": "Lời xin lỗi lịch sự khi bị trễ vì kẹt xe.",
          "en": "Sorry I'm late, traffic was terrible."
        },
        {
          "text": "Cảm ơn bạn rất nhiều vì đã giúp đỡ.",
          "pron": "깜 언 반 럿 니에우 비 다 줍 더.",
          "ko": "도와주셔서 정말 감사합니다.",
          "vi": "Câu cảm ơn chân thành khi nhận được sự giúp đỡ.",
          "en": "Thank you very much for your help."
        },
        {
          "text": "Hôm nay trời nóng quá nhỉ!",
          "pron": "홈 나이 쩌이 농 꾸아 니!",
          "ko": "오늘 날씨 정말 덥네요!",
          "vi": "Câu mở đầu trò chuyện về thời tiết.",
          "en": "It's so hot today, isn't it!"
        },
        {
          "text": "Hẹn gặp lại bạn lần sau nhé.",
          "pron": "헨 갑 라이 반 런 싸우 네.",
          "ko": "다음에 또 만나요.",
          "vi": "Lời chào tạm biệt thân mật hẹn ngày gặp lại.",
          "en": "See you again next time."
        }
      ],
      "market": [
        {
          "text": "Chị ơi, xoài này bao nhiêu tiền một ký ạ?",
          "pron": "찌 어이, 쏘아이 나이 바오 니에우 띠엔 못 끼 아?",
          "ko": "언니(사장님), 이 망고 1킬로에 얼마예요?",
          "vi": "Hỏi giá trái cây theo cân (ký) ở chợ.",
          "en": "Excuse me, how much is a kilo of these mangoes?"
        },
        {
          "text": "Mắc quá chị ơi, bớt một chút được không ạ?",
          "pron": "막 꾸아 찌 어이, 벗 못 쭛 득 콩 아?",
          "ko": "너무 비싸요, 조금만 깎아 주실 수 있나요?",
          "vi": "Câu trả giá nhẹ nhàng, thân thiện ở chợ truyền thống.",
          "en": "That's a bit expensive, could you lower the price a little?"
        },
        {
          "text": "Nếu tôi mua hai ký thì giá bao nhiêu?",
          "pron": "네우 또이 무아 하이 끼 티 야 바오 니에우?",
          "ko": "2킬로 사면 얼마 해 주실 수 있어요?",
          "vi": "Hỏi giá ưu đãi khi mua số lượng nhiều hơn.",
          "en": "How much would it be if I buy two kilos?"
        },
        {
          "text": "Tôi ăn thử một miếng trước khi mua được không?",
          "pron": "또이 안 트 못 미엉 쯔억 키 무아 득 콩?",
          "ko": "사기 전에 한 조각 맛봐도 될까요?",
          "vi": "Xin ăn thử trái cây trước khi quyết định mua.",
          "en": "May I try a piece before buying?"
        },
        {
          "text": "Chị chọn giúp tôi những quả chín và tươi nhé.",
          "pron": "찌 쫀 줍 또이 능 꾸아 찐 바 뜨어이 네.",
          "ko": "잘 익고 신선한 걸로 골라 주세요.",
          "vi": "Nhờ người bán chọn trái cây tươi ngon.",
          "en": "Please help me pick ripe and fresh ones."
        },
        {
          "text": "Có tiền lẻ thối lại tờ 500 nghìn không ạ?",
          "pron": "꺼 띠엔 레 토이 라이 떠 남 짬 응인 콩 아?",
          "ko": "50만 동짜리 거스름돈 있으세요?",
          "vi": "Hỏi xem người bán có tiền lẻ để thối tờ lớn không.",
          "en": "Do you have change for a 500,000-dong bill?"
        },
        {
          "text": "Ở đây có chuyển khoản không chị?",
          "pron": "어 더이 꺼 쭈이엔 콴 콩 찌?",
          "ko": "여기 계좌이체 되나요?",
          "vi": "Hỏi có nhận thanh toán chuyển khoản/QR hay không.",
          "en": "Do you accept bank transfer here?"
        },
        {
          "text": "Bỏ riêng rau với thịt giúp tôi nha.",
          "pron": "보 리엥 라우 버이 팃 줍 또이 냐.",
          "ko": "채소랑 고기는 따로 봉투에 담아 주세요.",
          "vi": "Nhờ đóng gói riêng thực phẩm sống và rau củ.",
          "en": "Please pack the vegetables and meat separately."
        },
        {
          "text": "Cho tôi thêm một bó hành lá nữa ạ.",
          "pron": "쪼 또이 템 못 보 한 라 느어 아.",
          "ko": "쪽파 한 단만 더 주세요.",
          "vi": "Mua thêm một món hàng nhỏ trước khi trả tiền.",
          "en": "Please give me one more bunch of scallions."
        },
        {
          "text": "Đủ rồi, tất cả hết bao nhiêu tiền ạ?",
          "pron": "두 로이, 떳 까 헷 바오 니에우 띠엔 아?",
          "ko": "다 됐어요, 전부 합해서 얼마예요?",
          "vi": "Hỏi tổng số tiền cần thanh toán.",
          "en": "That's all, how much is the total?"
        }
      ],
      "shopping": [
        {
          "text": "Tôi chỉ xem qua thôi ạ, cảm ơn bạn.",
          "pron": "또이 찌 쌤 꾸아 토이 아, 깜 언 반.",
          "ko": "그냥 둘러보는 중이에요, 감사합니다.",
          "vi": "Câu trả lời lịch sự khi nhân viên hỏi cần giúp gì.",
          "en": "I'm just browsing, thank you."
        },
        {
          "text": "Áo này có cỡ M không bạn?",
          "pron": "아오 나이 꺼 꺼 엠 콩 반?",
          "ko": "이 옷 M 사이즈 있나요?",
          "vi": "Hỏi xem cửa hàng có cỡ quần áo bạn cần không.",
          "en": "Do you have this shirt in size M?"
        },
        {
          "text": "Phòng thử đồ ở đâu ạ?",
          "pron": "퐁 트 도 어 더우 아?",
          "ko": "탈의실이 어디에 있나요?",
          "vi": "Hỏi vị trí phòng thử đồ trong cửa hàng.",
          "en": "Where is the fitting room?"
        },
        {
          "text": "Cái này hơi chật. Cho tôi thử cỡ lớn hơn nhé.",
          "pron": "까이 나이 허이 쩟. 쪼 또이 트 꺼 런 헌 네.",
          "ko": "이거 좀 끼네요. 한 치수 큰 거 입어 볼게요.",
          "vi": "Nói đồ bị chật và xin thử cỡ to hơn.",
          "en": "This is a bit tight. Let me try a larger size."
        },
        {
          "text": "Mẫu này còn màu khác không ạ?",
          "pron": "머우 나이 꼰 마우 칵 콩 아?",
          "ko": "이 디자인 다른 색상도 있나요?",
          "vi": "Hỏi về các lựa chọn màu sắc khác.",
          "en": "Does this style come in other colors?"
        },
        {
          "text": "Món này có đang giảm giá không bạn?",
          "pron": "몬 나이 꺼 당 얌 야 콩 반?",
          "ko": "이 상품 할인 중인가요?",
          "vi": "Kiểm tra xem sản phẩm có chương trình khuyến mãi không.",
          "en": "Is this item currently on sale?"
        },
        {
          "text": "Nếu không vừa thì có đổi trả được không ạ?",
          "pron": "네우 콩 브어 티 꺼 도이 짜 득 콩 아?",
          "ko": "안 맞으면 교환이나 반품 되나요?",
          "vi": "Hỏi chính sách đổi trả hàng của cửa hàng.",
          "en": "If it doesn't fit, can I exchange or return it?"
        },
        {
          "text": "Tôi trả bằng thẻ được không?",
          "pron": "또이 짜 방 테 득 콩?",
          "ko": "카드로 결제해도 될까요?",
          "vi": "Hỏi có thể thanh toán bằng thẻ ngân hàng không.",
          "en": "Can I pay by card?"
        },
        {
          "text": "Cho tôi xin hóa đơn nhé, tôi không cần túi nilon.",
          "pron": "쪼 또이 씬 화 던 네, 또이 콩 껀 뚜이 니론.",
          "ko": "영수증 주세요, 비닐봉투는 필요 없어요.",
          "vi": "Xin hóa đơn và từ chối túi nhựa.",
          "en": "Receipt please, I don't need a plastic bag."
        },
        {
          "text": "Gói quà giúp tôi được không ạ?",
          "pron": "고이 꾸아 줍 또이 득 콩 아?",
          "ko": "선물 포장해 주실 수 있을까요?",
          "vi": "Nhờ cửa hàng gói quà cho sản phẩm.",
          "en": "Could you gift-wrap this for me?"
        }
      ],
      "dining": [
        {
          "text": "Cho chúng tôi bàn cho hai người nhé.",
          "pron": "쪼 쭝 또이 반 쪼 하이 응으어이 네.",
          "ko": "두 명 자리 부탁드립니다.",
          "vi": "Nói số lượng người khi mới vào nhà hàng.",
          "en": "A table for two, please."
        },
        {
          "text": "Ở đây món nào ngon nhất vậy bạn?",
          "pron": "어 더이 몬 나오 응온 녓 버이 반?",
          "ko": "여기 어떤 메뉴가 제일 맛있어요?",
          "vi": "Nhờ nhân viên gợi ý món đặc trưng của quán.",
          "en": "Which dish is the best here?"
        },
        {
          "text": "Cho tôi một tô phở bò, không hành nhé.",
          "pron": "쪼 또이 못 또 퍼 보, 콩 한 네.",
          "ko": "소고기 쌀국수 한 그릇 주세요, 파는 빼고요.",
          "vi": "Gọi món quen thuộc kèm yêu cầu bỏ hành.",
          "en": "One bowl of beef pho, no scallions, please."
        },
        {
          "text": "Làm ít cay thôi ạ, tôi không ăn cay được.",
          "pron": "람 잇 까이 토이 아, 또이 콩 안 까이 득.",
          "ko": "덜 맵게 해 주세요, 매운 걸 못 먹어요.",
          "vi": "Yêu cầu giảm độ cay khi gọi món.",
          "en": "Please make it less spicy, I can't eat spicy food."
        },
        {
          "text": "Tôi bị dị ứng đậu phộng. Món này có đậu phộng không?",
          "pron": "또이 비 이 응 더우 퐁. 몬 나이 꺼 더우 퐁 콩?",
          "ko": "땅콩 알레르기가 있어요. 이 요리에 땅콩이 들어가나요?",
          "vi": "Câu rất quan trọng khi cần tránh nguyên liệu gây dị ứng.",
          "en": "I'm allergic to peanuts. Does this dish have any?"
        },
        {
          "text": "Không bỏ ngò rí và mắm tôm giúp tôi nhé.",
          "pron": "콩 보 응오 리 바 맘 똠 줍 또이 네.",
          "ko": "고수랑 새우젓(맘똠)은 빼고 주세요.",
          "vi": "Yêu cầu bỏ rau mùi hoặc nước chấm có mùi nồng.",
          "en": "Please leave out cilantro and shrimp paste."
        },
        {
          "text": "Cho tôi một ly trà đá và ít khăn giấy nhé.",
          "pron": "쪼 또이 못 리 짜 다 바 잇 칸 야이 네.",
          "ko": "아이스티(짜다) 한 잔이랑 휴지 좀 주세요.",
          "vi": "Gọi đồ uống phổ biến và xin thêm khăn giấy.",
          "en": "One iced tea and some napkins, please."
        },
        {
          "text": "Em ơi, tính tiền giúp anh nhé!",
          "pron": "엠 어이, 띤 띠엔 줍 안 네!",
          "ko": "여기 계산 좀 해 주세요!",
          "vi": "Gọi nhân viên thanh toán sau khi ăn xong.",
          "en": "Excuse me, could we get the bill?"
        },
        {
          "text": "Tụi mình trả tiền riêng được không bạn?",
          "pron": "뚜이 민 짜 띠엔 리엥 득 콩 반?",
          "ko": "저희 각자 따로 계산할 수 있을까요?",
          "vi": "Hỏi xem có chia hóa đơn trả riêng được không.",
          "en": "Can we pay separately?"
        },
        {
          "text": "Ngon quá! Phần còn lại gói mang về giúp tôi nhé.",
          "pron": "응온 꾸아! 펀 꼰 라이 고이 망 베 줍 또이 네.",
          "ko": "정말 맛있어요! 남은 건 포장해 주세요.",
          "vi": "Khen món ăn ngon và nhờ gói phần còn lại mang về.",
          "en": "Delicious! Please pack the leftovers to go."
        }
      ]
    },
    "grammar": [
      {
        "title": "1. 기본 어순과 예의 표현 (ạ / nhé)",
        "pattern": "S + V + O  |  문장 끝 + ạ(존칭) / nhé(부드러운 청유·부탁)",
        "explainKo": "베트남어 어순은 영어와 같은 주어+동사+목적어입니다. 문장 끝에 ạ를 붙이면 공손한 존댓말이 되고, nhé(남부 nha)는 친근하고 부드러운 부탁·제안이 됩니다.",
        "explainVi": "Tiếng Việt có trật tự Chủ ngữ - Động từ - Tân ngữ. Thêm 'ạ' cuối câu để thể hiện sự lịch sự; thêm 'nhé/nha' để câu đề nghị nghe nhẹ nhàng, thân thiện hơn.",
        "explainEn": "Vietnamese follows S-V-O order. Add 'ạ' at the end for polite respect and 'nhé' (South: 'nha') for a friendly, soft tone.",
        "examples": [
          {
            "text": "Cảm ơn chị ạ.",
            "ko": "언니(사장님) 감사합니다.",
            "vi": "Cảm ơn chị ạ.",
            "en": "Thank you (polite)."
          },
          {
            "text": "Cho tôi một ly cà phê sữa nhé.",
            "ko": "연유 커피 한 잔 주세요.",
            "vi": "Cho tôi một ly cà phê sữa nhé.",
            "en": "One iced milk coffee, please."
          },
          {
            "text": "Tôi muốn mua cái áo này.",
            "ko": "이 옷을 사고 싶어요.",
            "vi": "Tôi muốn mua cái áo này.",
            "en": "I want to buy this shirt."
          }
        ]
      },
      {
        "title": "2. 의문문 만들기 (có ... không?)",
        "pattern": "S + có + 동사/형용사 + không (ạ)?",
        "explainKo": "네/아니요로 답하는 질문은 동사·형용사 앞에 có, 문장 끝에 không을 붙입니다. 일상 회화에서는 có를 생략하고 끝에 không만 쓰기도 합니다.",
        "explainVi": "Câu hỏi có/không dùng cấu trúc 'có ... không'. Trong giao tiếp nhanh, có thể lược bỏ chữ 'có' và chỉ giữ 'không' ở cuối câu.",
        "explainEn": "Form yes/no questions with 'có ... không?'. In casual speech, 'có' is often dropped.",
        "examples": [
          {
            "text": "Ở đây có bán nước không ạ?",
            "ko": "여기 물 파나요?",
            "vi": "Ở đây có bán nước không ạ?",
            "en": "Do you sell water here?"
          },
          {
            "text": "Món này có cay không?",
            "ko": "이 음식 매운가요?",
            "vi": "Món này có cay không?",
            "en": "Is this dish spicy?"
          },
          {
            "text": "Bạn khỏe không?",
            "ko": "잘 지내세요? (có 생략)",
            "vi": "Bạn khỏe không?",
            "en": "Are you doing well?"
          }
        ]
      },
      {
        "title": "3. 시제 표시어 (đã / đang / sẽ)",
        "pattern": "과거: đã + V  |  진행: đang + V  |  미래: sẽ + V",
        "explainKo": "베트남어는 동사 모양이 변하지 않는 대신 동사 앞에 짧은 단어를 붙입니다. đã(과거), đang(진행 중), sẽ(미래) 세 개만 기억하면 됩니다.",
        "explainVi": "Động từ tiếng Việt không biến đổi hình thức. Chỉ cần thêm 'đã' (quá khứ), 'đang' (đang diễn ra), 'sẽ' (tương lai) ngay trước động từ.",
        "explainEn": "Vietnamese verbs never conjugate. Simply place 'đã' (past), 'đang' (progressive), or 'sẽ' (future) before the verb.",
        "examples": [
          {
            "text": "Tôi đã ăn sáng rồi.",
            "ko": "저 아침 이미 먹었어요.",
            "vi": "Tôi đã ăn sáng rồi.",
            "en": "I already ate breakfast."
          },
          {
            "text": "Tôi đang trên đường đến.",
            "ko": "가는 중이에요.",
            "vi": "Tôi đang trên đường đến.",
            "en": "I am on my way."
          },
          {
            "text": "Tôi sẽ quay lại ngày mai.",
            "ko": "내일 다시 올게요.",
            "vi": "Tôi sẽ quay lại ngày mai.",
            "en": "I will come back tomorrow."
          }
        ]
      },
      {
        "title": "4. 호칭 문화 (anh / chị / em / cô / chú)",
        "pattern": "상대와 나의 나이 관계로 '나'와 '너'가 바뀜",
        "explainKo": "베트남어는 영어의 I/You 대신 가족 호칭을 씁니다. 조금 위인 남성은 anh, 여성은 chị, 나보다 어린 사람은 em, 아주머니/아저씨는 cô/chú라고 부릅니다.",
        "explainVi": "Người Việt dùng đại từ theo quan hệ tuổi tác (anh, chị, em, cô, chú) thay vì một cặp I/You cố định như tiếng Anh.",
        "explainEn": "Use kinship pronouns based on relative age: anh (older brother/man), chị (older sister/woman), em (younger person), cô/chú (aunt/uncle).",
        "examples": [
          {
            "text": "Chị ơi, cái này bao nhiêu tiền?",
            "ko": "언니/누나(사장님), 이거 얼마예요?",
            "vi": "Chị ơi, cái này bao nhiêu tiền?",
            "en": "Excuse me, ma'am, how much is this?"
          },
          {
            "text": "Em ơi, tính tiền giúp anh nhé.",
            "ko": "직원분(동생), 계산 좀 도와주세요.",
            "vi": "Em ơi, tính tiền giúp anh nhé.",
            "en": "Excuse me, could you bring the bill?"
          },
          {
            "text": "Cô ơi, cho con một tô phở.",
            "ko": "이모님, 쌀국수 한 그릇 주세요.",
            "vi": "Cô ơi, cho con một tô phở.",
            "en": "Ma'am, one bowl of pho please."
          }
        ]
      },
      {
        "title": "5. 부정과 가능/불가능 (không / chưa / không ... được)",
        "pattern": "단순 부정: không + V  |  아직 안 함: chưa + V  |  불가능: không + V + được",
        "explainKo": "không은 단순 부정, chưa는 '아직 ~하지 않았다', 'không + 동사 + được'는 '~할 수 없다'(매운 걸 못 먹다 등)를 뜻합니다.",
        "explainVi": "'không' là phủ định đơn giản, 'chưa' nghĩa là chưa làm xong/chưa xảy ra, còn 'không + V + được' diễn tả không thể làm được.",
        "explainEn": "Use 'không' for simple negation, 'chưa' for 'not yet', and 'không + V + được' for 'cannot'.",
        "examples": [
          {
            "text": "Tôi không bỏ hành.",
            "ko": "파는 넣지 않을게요.",
            "vi": "Tôi không bỏ hành.",
            "en": "I don't want scallions."
          },
          {
            "text": "Tôi chưa nghe rõ.",
            "ko": "아직 잘 못 들었어요.",
            "vi": "Tôi chưa nghe rõ.",
            "en": "I didn't hear that clearly."
          },
          {
            "text": "Tôi không ăn cay được.",
            "ko": "저는 매운 음식을 못 먹어요.",
            "vi": "Tôi không ăn cay được.",
            "en": "I can't eat spicy food."
          }
        ]
      },
      {
        "title": "6. 수량·단위사와 주문 패턴 (Cho tôi + 숫자 + 단위사 + 명사)",
        "pattern": "Cho tôi + 숫자 + 분류사(cái/ly/tô/quả/ký) + 명사",
        "explainKo": "사물·음식을 셀 때는 분류사를 함께 씁니다. cái(일반 물건), ly(잔), tô/bát(그릇), quả/trái(과일), ký(킬로그램)가 가장 자주 쓰입니다.",
        "explainVi": "Khi đếm đồ vật hoặc gọi món, đặt lượng từ giữa số đếm và danh từ: cái (đồ vật), ly (cốc), tô/bát (bát lớn), quả/trái (hoa quả), ký (kilogram).",
        "explainEn": "Place classifiers between numbers and nouns: cái (items), ly (glasses), tô/bát (bowls), quả/trái (fruit), ký (kilo).",
        "examples": [
          {
            "text": "Cho tôi hai ly trà đá.",
            "ko": "아이스티 두 잔 주세요.",
            "vi": "Cho tôi hai ly trà đá.",
            "en": "Two glasses of iced tea, please."
          },
          {
            "text": "Tôi lấy một ký xoài chín.",
            "ko": "잘 익은 망고 1킬로 주세요.",
            "vi": "Tôi lấy một ký xoài chín.",
            "en": "I'll take one kilo of ripe mangoes."
          },
          {
            "text": "Cho tôi một tô phở gà.",
            "ko": "닭고기 쌀국수 한 그릇 주세요.",
            "vi": "Cho tôi một tô phở gà.",
            "en": "One bowl of chicken pho, please."
          }
        ]
      }
    ],
    "vocabQuiz": [
      {
        "q": "시장에서 'bao nhiêu tiền?'의 뜻은?",
        "ttsText": "Cái này bao nhiêu tiền?",
        "choices": [
          "어디에 있나요?",
          "몇 시인가요?",
          "얼마인가요?",
          "누구인가요?"
        ],
        "answer": 2,
        "explain": "bao nhiêu tiền은 가격을 묻는 가장 기본 표현으로 '얼마예요?'입니다.",
        "choiceNotes": [
          "오답: '어디에 있나요?'는 ở đâu?입니다.",
          "오답: '몇 시인가요?'는 mấy giờ?입니다.",
          "정답: bao nhiêu tiền?은 가격을 묻는 '얼마인가요?'입니다.",
          "오답: '누구인가요?'는 là ai?입니다."
        ]
      },
      {
        "q": "가격을 깎아 달라고 할 때 쓰는 베트남어 동사는?",
        "ttsText": "Bớt một chút được không ạ?",
        "choices": [
          "đợi (기다리다)",
          "mua (사다)",
          "ăn (먹다)",
          "bớt (깎다)"
        ],
        "answer": 3,
        "explain": "bớt는 가격이나 양을 줄여 달라는 뜻으로 시장 흥정에 필수입니다.",
        "choiceNotes": [
          "오답: đợi는 '기다리다'입니다.",
          "오답: mua는 '사다'입니다.",
          "오답: ăn은 '먹다'입니다.",
          "정답: bớt는 가격을 조금 줄여(깎아) 달라는 핵심 흥정 동사입니다."
        ]
      },
      {
        "q": "'거스름돈(잔돈)'을 뜻하는 베트남어 표현은?",
        "ttsText": "Có tiền lẻ thối lại không?",
        "choices": [
          "tiền lẻ",
          "hóa đơn",
          "giảm giá",
          "phòng thử"
        ],
        "answer": 0,
        "explain": "tiền lẻ는 잔돈/거스름돈, hóa đơn은 영수증, giảm giá는 할인입니다.",
        "choiceNotes": [
          "정답: tiền lẻ는 잔돈·거스름돈입니다.",
          "오답: hóa đơn은 영수증(계산서)입니다.",
          "오답: giảm giá는 가격 할인입니다.",
          "오답: phòng thử는 탈의실입니다."
        ]
      },
      {
        "q": "식당에서 'tính tiền'이라고 하면 무슨 뜻인가요?",
        "ttsText": "Em ơi, tính tiền giúp anh nhé!",
        "choices": [
          "물 주세요",
          "계산해 주세요",
          "포장해 주세요",
          "메뉴판 주세요"
        ],
        "answer": 1,
        "explain": "tính tiền은 직역하면 '돈을 계산하다'이며 계산서를 요청할 때 씁니다.",
        "choiceNotes": [
          "오답: '물 주세요'는 cho xin nước입니다.",
          "정답: tính tiền은 직역 '돈을 계산하다'로 계산서 요청입니다.",
          "오답: '포장해 주세요'는 gói mang về입니다.",
          "오답: '메뉴판 주세요'는 cho xem thực đơn입니다."
        ]
      },
      {
        "q": "'dị ứng'은 어떤 뜻인가요?",
        "ttsText": "Tôi bị dị ứng đậu phộng.",
        "choices": [
          "배고픔",
          "할인",
          "알레르기",
          "매운맛"
        ],
        "answer": 2,
        "explain": "bị dị ứng는 '~에 알레르기가 있다'는 뜻입니다. đậu phộng은 땅콩입니다.",
        "choiceNotes": [
          "오답: '배고픔'은 đói bụng입니다.",
          "오답: '할인'은 giảm giá입니다.",
          "정답: dị ứng은 알레르기이며 bị dị ứng으로 '~에 알레르기가 있다'입니다.",
          "오답: '매운맛'은 cay입니다."
        ]
      },
      {
        "q": "옷 가게에서 'phòng thử đồ'는 어디인가요?",
        "ttsText": "Phòng thử đồ ở đâu ạ?",
        "choices": [
          "계산대",
          "화장실",
          "출구",
          "탈의실"
        ],
        "answer": 3,
        "explain": "phòng(방) + thử(시험하다) + đồ(옷/물건) = 탈의실입니다.",
        "choiceNotes": [
          "오답: 계산대는 quầy thanh toán입니다.",
          "오답: 화장실은 nhà vệ sinh입니다.",
          "오답: 출구는 lối ra입니다.",
          "정답: phòng(방) + thử(입어 보다) + đồ(옷) = 탈의실입니다."
        ]
      },
      {
        "q": "남부 베트남에서 자주 쓰는 '고수(cilantro)'는?",
        "ttsText": "Không bỏ ngò rí giúp tôi nhé.",
        "choices": [
          "ngò rí",
          "ớt",
          "hành lá",
          "chanh"
        ],
        "answer": 0,
        "explain": "ngò rí(북부 rau mùi)는 고수, hành lá는 파, ớt는 고추, chanh은 라임입니다.",
        "choiceNotes": [
          "정답: ngò rí(북부 rau mùi)는 고수(cilantro)입니다.",
          "오답: ớt는 매운 고추입니다.",
          "오답: hành lá는 파(쪽파)입니다.",
          "오답: chanh은 라임/레몬입니다."
        ]
      },
      {
        "q": "식당에서 'trà đá'는 무엇인가요?",
        "ttsText": "Cho tôi một ly trà đá.",
        "choices": [
          "뜨거운 커피",
          "아이스티",
          "생수",
          "코코넛 주스"
        ],
        "answer": 1,
        "explain": "trà(차) + đá(얼음) = 아이스티입니다. 베트남 식당의 가장 흔한 음료입니다.",
        "choiceNotes": [
          "오답: 뜨거운 커피는 cà phê nóng입니다.",
          "정답: trà(차) + đá(얼음) = 베트남 기본 아이스티입니다.",
          "오답: 생수는 nước suối입니다.",
          "오답: 코코넛 주스는 nước dừa입니다."
        ]
      },
      {
        "q": "'đổi trả'가 쇼핑에서 뜻하는 것은?",
        "ttsText": "Có đổi trả được không ạ?",
        "choices": [
          "포장",
          "예약",
          "교환·반품",
          "배달"
        ],
        "answer": 2,
        "explain": "đổi(교환하다) + trả(반품하다) = 교환 및 반품입니다.",
        "choiceNotes": [
          "오답: 포장은 gói mang về입니다.",
          "오답: 예약은 đặt bàn / đặt chỗ입니다.",
          "정답: đổi(교환) + trả(반품) = 교환·반품입니다.",
          "오답: 배달은 giao hàng입니다."
        ]
      },
      {
        "q": "'gói mang về'의 뜻은?",
        "ttsText": "Gói mang về giúp tôi nhé.",
        "choices": [
          "여기서 먹을게요",
          "카드 결제할게요",
          "반찬 더 주세요",
          "포장해서 가져갈게요"
        ],
        "answer": 3,
        "explain": "gói(싸다/포장하다) + mang về(가져가다) = 테이크아웃 포장입니다.",
        "choiceNotes": [
          "오답: '여기서 먹을게요'는 ăn tại chỗ입니다.",
          "오답: '카드 결제'는 thanh toán bằng thẻ입니다.",
          "오답: '반찬 더 주세요'는 cho thêm đồ ăn kèm입니다.",
          "정답: gói(싸다) + mang về(가져가다) = 테이크아웃 포장입니다."
        ]
      },
      {
        "q": "'đường kẹt xe quá'는 어떤 상황일까요?",
        "ttsText": "Xin lỗi tôi đến trễ, đường kẹt xe quá.",
        "choices": [
          "길이 너무 막혀요",
          "날씨가 너무 추워요",
          "음식이 너무 짜요",
          "가게가 문 닫았어요"
        ],
        "answer": 0,
        "explain": "kẹt xe는 교통 체증(차가 막힘)을 뜻합니다.",
        "choiceNotes": [
          "정답: kẹt xe는 교통 체증(길이 막힘)을 뜻합니다.",
          "오답: '날씨가 춥다'는 trời lạnh입니다.",
          "오답: '음식이 짜다'는 món ăn mặn입니다.",
          "오답: '문 닫았다'는 đóng cửa입니다."
        ]
      },
      {
        "q": "과일을 고를 때 'chín'은 어떤 상태인가요?",
        "ttsText": "Chọn giúp tôi những quả chín nhé.",
        "choices": [
          "덜 익은",
          "잘 익은",
          "썩은",
          "비싼"
        ],
        "answer": 1,
        "explain": "chín은 과일이 잘 익은 상태(또는 음식이 잘 익은 상태)를 뜻합니다.",
        "choiceNotes": [
          "오답: '덜 익은'은 xanh / sống입니다.",
          "정답: chín은 과일이나 음식이 먹기 좋게 잘 익은 상태입니다.",
          "오답: '썩은'은 hư / thối입니다.",
          "오답: '비싼'은 đắt / mắc입니다."
        ]
      }
    ],
    "grammarQuiz": [
      {
        "q": "베트남어에서 문장 끝에 붙여 정중한 존칭 느낌을 주는 말은?",
        "choices": [
          "không",
          "đã",
          "nhưng",
          "ạ"
        ],
        "answer": 3,
        "explain": "'ạ'는 나보다 윗사람이나 손님/직원에게 공손하게 말할 때 문장 끝에 붙입니다.",
        "choiceNotes": [
          "오답: không은 부정문·의문문 끝에 붙이는 말입니다.",
          "오답: đã는 과거를 나타내는 표시어입니다.",
          "오답: nhưng은 '하지만' 접속사입니다.",
          "정답: ạ는 윗사람·직원에게 예의를 갖추어 문장 끝에 붙이는 존칭입니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 의문 패턴은?  Món này ___ cay ___?",
        "choices": [
          "có / không",
          "đã / rồi",
          "đang / nhé",
          "sẽ / chưa"
        ],
        "answer": 0,
        "explain": "네/아니요 질문의 기본 틀은 'có + 동사/형용사 + không?'입니다.",
        "choiceNotes": [
          "정답: 베트남어 네/아니요 의문문 기본 틀은 có + 형용사/동사 + không?입니다.",
          "오답: đã / rồi는 '이미 ~했다'는 과거 완료 표현입니다.",
          "오답: đang / nhé는 진행 + 부드러운 청유로 의문문이 안 됩니다.",
          "오답: sẽ / chưa는 미래와 미완료가 섞여 틀린 조합입니다."
        ]
      },
      {
        "q": "'지금 가는 중이에요'를 뜻하는 시제 표시어는?",
        "choices": [
          "đã",
          "đang",
          "sẽ",
          "chưa"
        ],
        "answer": 1,
        "explain": "đang은 현재 진행 중인 동작을 표시합니다. (đã=과거, sẽ=미래)",
        "choiceNotes": [
          "오답: đã는 이미 끝난 과거 시제 표시어입니다.",
          "정답: đang은 '지금 ~하는 중'인 현재진행 표시어입니다.",
          "오답: sẽ는 앞으로 일어날 미래 시제 표시어입니다.",
          "오답: chưa는 '아직 ~하지 않았다'는 부정어입니다."
        ]
      },
      {
        "q": "'저는 이미 아침을 먹었어요'에 알맞은 단어는?",
        "choices": [
          "đang",
          "sẽ",
          "đã",
          "không"
        ],
        "answer": 2,
        "explain": "이미 끝난 과거 행동 앞에는 'đã'를 씁니다.",
        "choiceNotes": [
          "오답: đang은 현재 진행 중인 동작에 씁니다.",
          "오답: sẽ는 아직 안 한 미래 예정에 씁니다.",
          "정답: đã는 이미 끝낸 과거 행동 앞에 씁니다.",
          "오답: không은 '안 먹는다'는 단순 부정입니다."
        ]
      },
      {
        "q": "'저는 매운 음식을 못 먹어요(불가능)'의 올바른 어순은?",
        "choices": [
          "Tôi ăn được không cay.",
          "Tôi được ăn không cay.",
          "Tôi chưa cay ăn.",
          "Tôi không ăn cay được."
        ],
        "answer": 3,
        "explain": "불가능 표현은 'không + 동사 + (목적어) + được' 어순을 씁니다.",
        "choiceNotes": [
          "오답: 부정어 không이 được 뒤에 와서 어순이 틀렸습니다.",
          "오답: được가 동사 앞에 와서 뜻이 어색합니다.",
          "오답: chưa(아직)와 형용사·동사 위치가 모두 틀립니다.",
          "정답: 불가능은 'không + 동사 + 목적어 + được' 어순이 정답입니다."
        ]
      },
      {
        "q": "'아이스티 두 잔 주세요'에서 '잔'에 해당하는 분류사는?",
        "choices": [
          "ly",
          "ký",
          "tô",
          "cái"
        ],
        "answer": 0,
        "explain": "음료수 잔을 셀 때는 분류사 'ly'(북부 cốc)를 씁니다.",
        "choiceNotes": [
          "정답: 음료수 '잔'을 셀 때는 분류사 ly(북부 cốc)를 씁니다.",
          "오답: ký는 무게 단위 킬로그램(kg)입니다.",
          "오답: tô는 국·쌀국수 등 큰 그릇 분류사입니다.",
          "오답: cái는 일반 사물 '개' 분류사입니다."
        ]
      },
      {
        "q": "쌀국수 한 '그릇'을 주문할 때 쓰는 분류사는?",
        "choices": [
          "bó",
          "tô",
          "quyển",
          "đôi"
        ],
        "answer": 1,
        "explain": "큰 면/국 그릇을 셀 때는 'tô'(북부 bát)를 씁니다.",
        "choiceNotes": [
          "오답: bó는 채소·꽃 등을 세는 '단/묶음'입니다.",
          "정답: 쌀국수 같은 큰 그릇을 셀 때는 tô(북부 bát)를 씁니다.",
          "오답: quyển은 책·노트 '권' 분류사입니다.",
          "오답: đôi는 신발·젓가락 '켤레/쌍' 분류사입니다."
        ]
      },
      {
        "q": "시장에서 나보다 나이가 조금 많아 보이는 여성 사장님을 부르는 말은?",
        "choices": [
          "em",
          "con",
          "chị",
          "bạn"
        ],
        "answer": 2,
        "explain": "나보다 약간 위인 여성에게는 'chị'를 씁니다. (어린 사람=em)",
        "choiceNotes": [
          "오답: em은 나보다 어린 사람에게 쓰는 호칭입니다.",
          "오답: con은 부모님이나 아주 나이 많은 어른께 나를 낮춰 부를 때 씁니다.",
          "정답: 나보다 나이가 조금 많아 보이는 여성에게는 chị를 씁니다.",
          "오답: bạn은 또래 친구에게 쓰는 말이라 사장님께는 어색합니다."
        ]
      },
      {
        "q": "'아직 잘 못 들었어요'에서 '아직 ~않다'를 뜻하는 단어는?",
        "choices": [
          "quá",
          "sẽ",
          "rất",
          "chưa"
        ],
        "answer": 3,
        "explain": "'chưa'는 '아직 ~하지 않았다'를 뜻하는 부정어입니다.",
        "choiceNotes": [
          "오답: quá는 '너무'라는 정도 부사입니다.",
          "오답: sẽ는 미래 시제 표시어입니다.",
          "오답: rất는 '매우'라는 정도 부사입니다.",
          "정답: chưa는 '아직 ~하지 않았다'를 뜻하는 부정어입니다."
        ]
      },
      {
        "q": "문장 끝에 붙여 '부드러운 부탁·제안' 느낌을 내는 말은?",
        "choices": [
          "nhé",
          "không",
          "được",
          "rồi"
        ],
        "answer": 0,
        "explain": "'nhé'(남부 nha)는 부드럽고 친근하게 부탁·동의를 구할 때 붙입니다.",
        "choiceNotes": [
          "정답: nhé(남부 nha)는 문장 끝에 붙여 부드러운 부탁·제안을 만듭니다.",
          "오답: không은 부정·의문 어미입니다.",
          "오답: được는 가능·허락을 나타냅니다.",
          "오답: rồi는 '이미/됐다'는 완료 표현입니다."
        ]
      }
    ],
    "grammarTree": [
      {
        "stage": "1단계",
        "title": "기본 어순과 예의 호칭 (S+V+O · ạ / nhé)",
        "whyFirst": "베트남어는 어순이 영어처럼 단순하고, 상대 호칭과 문장 끝 'ạ / nhé'만 지켜도 예의 바르게 들립니다.",
        "branches": [
          {
            "title": "기본 어순 S + V + O",
            "formula": "주어 + 동사 + 목적어",
            "point": "동사 변형이 없어 단어를 순서대로 잇기만 하면 됩니다.",
            "example": "Tôi mua táo.",
            "exampleMeaning": "저는 사과를 삽니다."
          },
          {
            "title": "존칭과 부드러운 어투",
            "formula": "문장 끝 + ạ(존칭) / nhé(부드러운 청유)",
            "point": "어른·직원에게는 ạ, 친근한 부탁엔 nhé(남부 nha).",
            "example": "Chị bớt cho em một chút nhé ạ.",
            "exampleMeaning": "언니, 조금만 깎아 주세요."
          },
          {
            "title": "나이 기준 호칭 문화",
            "formula": "anh(오빠/형) · chị(언니/누나) · em(동생) · cô/chú",
            "point": "'나'와 '너'가 상대와의 나이 관계로 바뀝니다.",
            "example": "Chị ơi, cái này bao nhiêu tiền ạ?",
            "exampleMeaning": "사장님(언니), 이거 얼마예요?"
          }
        ]
      },
      {
        "stage": "2단계",
        "title": "시제 표시어 3개 (đã · đang · sẽ)",
        "whyFirst": "동사 모양을 바꿀 필요 없이 앞에 단어 하나만 붙이면 과거·진행·미래가 끝납니다.",
        "branches": [
          {
            "title": "과거 (이미 끝남)",
            "formula": "đã + 동사",
            "point": "이미 먹었거나 샀을 때 동사 앞에 đã.",
            "example": "Tôi đã ăn sáng rồi.",
            "exampleMeaning": "저는 이미 아침을 먹었어요."
          },
          {
            "title": "현재진행 (지금 하는 중)",
            "formula": "đang + 동사",
            "point": "지금 가고 있거나 둘러보는 중일 때 đang.",
            "example": "Tôi đang đi tới rồi.",
            "exampleMeaning": "지금 가는 중이에요."
          },
          {
            "title": "미래 (할 예정)",
            "formula": "sẽ + 동사",
            "point": "앞으로 할 행동 앞에 sẽ.",
            "example": "Ngày mai tôi sẽ mua.",
            "exampleMeaning": "내일 살 거예요."
          }
        ]
      },
      {
        "stage": "3단계",
        "title": "질문과 부정·불가능 (có...không? · không · chưa · được)",
        "whyFirst": "매운지 묻고, 아직 안 했거나 못 먹는다고 말하는 패턴은 식당·시장 생존 핵심입니다.",
        "branches": [
          {
            "title": "네/아니요 질문",
            "formula": "S + có + 동사/형용사 + không (ạ)?",
            "point": "có와 không 사이에 핵심 동사·형용사를 넣습니다.",
            "example": "Món này có cay không ạ?",
            "exampleMeaning": "이 요리 맵나요?"
          },
          {
            "title": "단순 부정 vs 아직 안 함",
            "formula": "không + V (안 함)  |  chưa + V (아직 안 함)",
            "point": "못 들었을 때 '아직 못 들었다'는 chưa를 씁니다.",
            "example": "Tôi chưa nghe rõ.",
            "exampleMeaning": "아직 잘 못 들었어요."
          },
          {
            "title": "불가능 (못 함)",
            "formula": "không + 동사 + (목적어) + được",
            "point": "문장 끝에 được를 붙여야 '할 수 없다'는 뜻이 완성됩니다.",
            "example": "Tôi không ăn cay được.",
            "exampleMeaning": "저는 매운 음식을 못 먹어요."
          }
        ]
      },
      {
        "stage": "4단계",
        "title": "수량 · 분류사 (분류사 없이 못 세는 명사)",
        "whyFirst": "음료·쌀국수·과일을 주문할 때 알맞은 분류사(ly/tô/quả/ký/cái)를 넣어야 현지인처럼 들립니다.",
        "branches": [
          {
            "title": "주문 기본 공식",
            "formula": "Cho tôi + 숫자 + 분류사 + 명사",
            "point": "Cho tôi는 '저에게 ~을 주세요'라는 만능 주문 틀.",
            "example": "Cho tôi hai ly trà đá.",
            "exampleMeaning": "아이스티 두 잔 주세요."
          },
          {
            "title": "핵심 분류사 짝짓기",
            "formula": "ly(잔) · tô(그릇) · quả/trái(과일) · ký(kg) · cái(개)",
            "point": "남부는 ly/tô/trái, 북부는 cốc/bát/quả를 주로 씁니다.",
            "example": "Cho tôi một tô phở bò.",
            "exampleMeaning": "소고기 쌀국수 한 그릇 주세요."
          },
          {
            "title": "상태·강도 수식",
            "formula": "quá(너무) · rất(매우)",
            "point": "길 막힘, 날씨, 맛을 생생하게 표현합니다.",
            "example": "Hôm nay đường kẹt xe quá!",
            "exampleMeaning": "오늘 길이 너무 막혀요!"
          }
        ]
      },
      {
        "stage": "5단계",
        "title": "상황별 실전 문장 조립 (시장·쇼핑·식당)",
        "whyFirst": "자주 쓰는 현지 생활 어휘와 1~4단계 패턴을 바로 결합해 실전에 씁니다.",
        "branches": [
          {
            "title": "시장 · 흥정과 과일 고르기",
            "formula": "bao nhiêu tiền? · bớt · tiền lẻ · chín",
            "point": "가격 묻기 → 깎기 → 잘 익었는지 확인 → 잔돈 받기.",
            "example": "Quả này chín chưa? Bớt chút nhé!",
            "exampleMeaning": "이 과일 익었나요? 조금 깎아 주세요!"
          },
          {
            "title": "쇼핑 · 탈의실과 교환·반품",
            "formula": "phòng thử đồ · đổi trả · hóa đơn",
            "point": "영수증 챙기고 교환·반품 가능 여부 먼저 확인.",
            "example": "Phòng thử đồ ở đâu? Có đổi trả được không?",
            "exampleMeaning": "탈의실 어디예요? 교환·반품 되나요?"
          },
          {
            "title": "식당 · 고수·알레르기·포장·계산",
            "formula": "không ngò rí · dị ứng · gói mang về · tính tiền",
            "point": "빼고 싶은 재료와 알레르기를 먼저 말해 두면 안전.",
            "example": "Em bị dị ứng đậu phộng. Tính tiền giúp em nhé!",
            "exampleMeaning": "땅콩 알레르기 있어요. 계산해 주세요!"
          }
        ]
      }
    ]
  },
  "es": {
    "id": "es",
    "title": "스페인어",
    "titleVi": "Tiếng Tây Ban Nha",
    "titleEn": "Spanish",
    "ttsLang": "es-ES",
    "phrases": {
      "conv": [
        {
          "text": "Hola, ¿cómo has estado últimamente?",
          "pron": "올라, 꼬모 아스 에스따도 울띠마멘떼?",
          "ko": "안녕하세요, 요즘 어떻게 지내셨어요?",
          "vi": "Xin chào, dạo này bạn thế nào?",
          "en": "Hi, how have you been lately?"
        },
        {
          "text": "¿Puede hablar un poco más despacio, por favor?",
          "pron": "뿌에데 아블라르 운 뽀꼬 마스 데스빠씨오, 뽀르 파보르?",
          "ko": "조금만 더 천천히 말씀해 주시겠어요?",
          "vi": "Bạn có thể nói chậm hơn một chút được không?",
          "en": "Could you speak a little more slowly, please?"
        },
        {
          "text": "Perdón, no lo entendí bien. ¿Puede repetir?",
          "pron": "뻬르돈, 노 로 엔뗀디 비엔. 뿌에데 레뻬띠르?",
          "ko": "죄송해요, 잘 못 알아들었어요. 다시 말씀해 주시겠어요?",
          "vi": "Xin lỗi, tôi chưa nghe rõ. Bạn có thể nhắc lại không?",
          "en": "Sorry, I didn't understand well. Can you repeat that?"
        },
        {
          "text": "Disculpe, ¿dónde está la estación de metro más cercana?",
          "pron": "디스꿀뻬, 돈데 에스따 라 에스따씨온 데 메뜨로 마스 쎄르까나?",
          "ko": "실례합니다, 가장 가까운 지하철역이 어디에 있나요?",
          "vi": "Xin lỗi, ga tàu điện ngầm gần nhất ở đâu ạ?",
          "en": "Excuse me, where is the nearest subway station?"
        },
        {
          "text": "¿Tiene la contraseña del wifi, por favor?",
          "pron": "띠에네 라 꼰뜨라세냐 델 위피, 뽀르 파보르?",
          "ko": "와이파이 비밀번호 알려 주시겠어요?",
          "vi": "Cho tôi xin mật khẩu Wi-Fi được không ạ?",
          "en": "Do you have the Wi-Fi password, please?"
        },
        {
          "text": "Ya voy de camino. Llego en diez minutos.",
          "pron": "야 보이 데 까미노. 예고 엔 디에스 미누또스.",
          "ko": "가는 중이에요. 10분 뒤에 도착해요.",
          "vi": "Tôi đang trên đường đến. 10 phút nữa tôi tới.",
          "en": "I'm on my way. I'll arrive in ten minutes."
        },
        {
          "text": "Lo siento por llegar tarde, había mucho tráfico.",
          "pron": "로 시엔또 뽀르 예가르 따르데, 아비아 무초 뜨라피꼬.",
          "ko": "늦어서 죄송해요, 차가 너무 막혔어요.",
          "vi": "Xin lỗi vì đến muộn, đường kẹt xe quá.",
          "en": "Sorry for arriving late, there was a lot of traffic."
        },
        {
          "text": "Muchas gracias por su ayuda hoy.",
          "pron": "무차스 그라씨아스 뽀르 수 아유다 오이.",
          "ko": "오늘 도와주셔서 정말 감사합니다.",
          "vi": "Cảm ơn rất nhiều vì sự giúp đỡ hôm nay.",
          "en": "Thank you very much for your help today."
        },
        {
          "text": "¡Qué buen tiempo hace hoy!",
          "pron": "께 부엔 띠엠뽀 아쎄 오이!",
          "ko": "오늘 날씨 정말 좋네요!",
          "vi": "Thời tiết hôm nay đẹp quá!",
          "en": "What great weather we're having today!"
        },
        {
          "text": "Seguimos en contacto. ¡Hasta pronto!",
          "pron": "세기모스 엔 꼰딱또. 아스따 쁘론또!",
          "ko": "계속 연락해요. 조만간 또 봐요!",
          "vi": "Giữ liên lạc nhé. Hẹn sớm gặp lại!",
          "en": "Let's keep in touch. See you soon!"
        }
      ],
      "market": [
        {
          "text": "¿A cuánto está el kilo de fresas?",
          "pron": "아 꾸안또 에스따 엘 낄로 데 프레사스?",
          "ko": "딸기 1킬로에 얼마예요?",
          "vi": "Một ký dâu tây giá bao nhiêu ạ?",
          "en": "How much is a kilo of strawberries?"
        },
        {
          "text": "Póngame medio kilo de tomates maduros, por favor.",
          "pron": "뽕가메 메디오 낄로 데 또마떼스 마두로스, 뽀르 파보르.",
          "ko": "잘 익은 토마토 반 킬로 주세요.",
          "vi": "Cho tôi nửa ký cà chua chín nhé.",
          "en": "Give me half a kilo of ripe tomatoes, please."
        },
        {
          "text": "¿Esta fruta es fresca y de temporada?",
          "pron": "에스따 프루따 에스 프레스까 이 데 뗌뽀라다?",
          "ko": "이 과일 신선하고 제철 과일인가요?",
          "vi": "Trái cây này có tươi và đúng mùa không ạ?",
          "en": "Is this fruit fresh and in season?"
        },
        {
          "text": "Si me llevo tres, ¿me hace un buen precio?",
          "pron": "시 메 예보 뜨레스, 메 아쎄 운 부엔 쁘레씨오?",
          "ko": "세 개 사면 좀 더 좋은 가격에 주실 수 있나요?",
          "vi": "Nếu tôi mua ba cái thì có bớt giá không ạ?",
          "en": "If I take three, can you give me a good price?"
        },
        {
          "text": "¿Puedo probar un trozo antes de comprar?",
          "pron": "뿌에도 쁘로바르 운 뜨로쏘 안떼스 데 꼼쁘라르?",
          "ko": "사기 전에 한 조각 맛봐도 될까요?",
          "vi": "Tôi ăn thử một miếng trước khi mua được không?",
          "en": "Can I try a piece before buying?"
        },
        {
          "text": "Escoja los que no estén golpeados, por favor.",
          "pron": "에스꼬하 로스 께 노 에스뗀 골뻬아도스, 뽀르 파보르.",
          "ko": "멍들지 않은 것으로 골라 주세요.",
          "vi": "Chọn giúp tôi những quả không bị dập nhé.",
          "en": "Please pick the ones that aren't bruised."
        },
        {
          "text": "¿Tiene cambio para un billete de veinte euros?",
          "pron": "띠에네 깜비오 빠라 운 비예떼 데 베인떼 에우로스?",
          "ko": "20유로짜리 거스름돈 있으세요?",
          "vi": "Bạn có tiền lẻ thối tờ 20 euro không?",
          "en": "Do you have change for a twenty-euro bill?"
        },
        {
          "text": "¿Aceptan pago con tarjeta o solo efectivo?",
          "pron": "아쎕딴 빠고 꼰 따르헤따 오 솔로 에펙띠보?",
          "ko": "카드 결제 되나요, 아니면 현금만 되나요?",
          "vi": "Ở đây nhận thẻ hay chỉ tiền mặt thôi ạ?",
          "en": "Do you accept card or cash only?"
        },
        {
          "text": "¿Me lo pone en una bolsa aparte, por favor?",
          "pron": "메 로 뽀네 엔 우나 볼사 아빠르떼, 뽀르 파보르?",
          "ko": "이건 따로 봉투에 담아 주시겠어요?",
          "vi": "Bỏ riêng vào một túi khác giúp tôi nhé?",
          "en": "Could you put this in a separate bag, please?"
        },
        {
          "text": "Muchas gracias, ¿cuánto es en total?",
          "pron": "무차스 그라씨아스, 꾸안또 에스 엔 또딸?",
          "ko": "감사합니다, 총 얼마인가요?",
          "vi": "Cảm ơn nhiều, tổng cộng hết bao nhiêu ạ?",
          "en": "Thank you very much, how much is it in total?"
        }
      ],
      "shopping": [
        {
          "text": "Solo estoy mirando por ahora, gracias.",
          "pron": "솔로 에스또이 미란도 뽀르 아오라, 그라씨아스.",
          "ko": "지금은 그냥 둘러보는 중이에요, 감사합니다.",
          "vi": "Hiện tại tôi chỉ xem qua thôi, cảm ơn nhé.",
          "en": "I'm just browsing for now, thanks."
        },
        {
          "text": "¿Tiene esta chaqueta en talla mediana?",
          "pron": "띠에네 에스따 차께따 엔 따야 메디아나?",
          "ko": "이 재킷 미디엄 사이즈 있나요?",
          "vi": "Áo khoác này có cỡ vừa (M) không ạ?",
          "en": "Do you have this jacket in a medium?"
        },
        {
          "text": "Disculpe, ¿dónde están los probadores?",
          "pron": "디스꿀뻬, 돈데 에스딴 로스 쁘로바도레스?",
          "ko": "실례합니다, 탈의실이 어디에 있나요?",
          "vi": "Xin lỗi, phòng thử đồ ở đâu ạ?",
          "en": "Excuse me, where are the fitting rooms?"
        },
        {
          "text": "Me queda un poco apretado. ¿Puedo probar una talla más grande?",
          "pron": "메 께다 운 뽀꼬 아쁘레따도. 뿌에도 쁘로바르 우나 따야 마스 그란데?",
          "ko": "조금 끼네요. 한 치수 큰 걸 입어 봐도 될까요?",
          "vi": "Hơi chật một chút. Tôi thử cỡ lớn hơn được không?",
          "en": "It's a bit tight. Can I try a bigger size?"
        },
        {
          "text": "¿Tienen este modelo en otros colores?",
          "pron": "띠에넨 에스떼 모델로 엔 오뜨로스 꼴로레스?",
          "ko": "이 모델 다른 색상도 있나요?",
          "vi": "Mẫu này còn màu khác không ạ?",
          "en": "Do you have this style in other colors?"
        },
        {
          "text": "¿Está rebajado este artículo?",
          "pron": "에스따 레바하도 에스떼 아르띠꿀로?",
          "ko": "이 상품 할인 중인 건가요?",
          "vi": "Món này có đang giảm giá không ạ?",
          "en": "Is this item on sale?"
        },
        {
          "text": "¿Cuál es la política de cambios y devoluciones?",
          "pron": "꾸알 에스 라 뽈리띠까 데 깜비오스 이 데볼루씨오네스?",
          "ko": "교환 및 반품 규정이 어떻게 되나요?",
          "vi": "Chính sách đổi trả hàng như thế nào ạ?",
          "en": "What is your exchange and return policy?"
        },
        {
          "text": "¿Puedo pagar con tarjeta sin contacto?",
          "pron": "뿌에도 빠가르 꼰 따르헤따 신 꼰딱또?",
          "ko": "비접촉 카드로 결제할 수 있나요?",
          "vi": "Tôi có thể thanh toán bằng thẻ chạm không?",
          "en": "Can I pay by contactless card?"
        },
        {
          "text": "¿Me da un ticket regalo, por favor?",
          "pron": "메 다 운 띠껫 레갈로, 뽀르 파보르?",
          "ko": "선물용 영수증으로 주시겠어요?",
          "vi": "Cho tôi xin hóa đơn quà tặng nhé?",
          "en": "Could you give me a gift receipt, please?"
        },
        {
          "text": "¿Necesito conservar el recibo para un cambio?",
          "pron": "네쎄시또 꼰세르바르 엘 레씨보 빠라 운 깜비오?",
          "ko": "교환하려면 영수증을 보관해야 하나요?",
          "vi": "Tôi có cần giữ hóa đơn để đổi hàng không ạ?",
          "en": "Do I need to keep the receipt for an exchange?"
        }
      ],
      "dining": [
        {
          "text": "Una mesa para dos, por favor. ¿Hay mucha espera?",
          "pron": "우나 메사 빠라 도스, 뽀르 파보르. 아이 무차 에스뻬라?",
          "ko": "두 명 자리 부탁해요. 대기가 긴가요?",
          "vi": "Cho bàn cho hai người ạ. Có phải chờ lâu không?",
          "en": "A table for two, please. Is there a long wait?"
        },
        {
          "text": "¿Nos trae la carta, por favor?",
          "pron": "노스 뜨라에 라 까르따, 뽀르 파보르?",
          "ko": "메뉴판 좀 갖다 주시겠어요?",
          "vi": "Cho chúng tôi xin thực đơn nhé.",
          "en": "Could you bring us the menu, please?"
        },
        {
          "text": "¿Qué nos recomienda hoy?",
          "pron": "께 노스 레꼬미엔다 오이?",
          "ko": "오늘 어떤 메뉴를 추천해 주시겠어요?",
          "vi": "Hôm nay bạn gợi ý món gì ạ?",
          "en": "What do you recommend today?"
        },
        {
          "text": "Soy alérgico a los frutos secos y al marisco.",
          "pron": "소이 알레르히꼬 아 로스 프루또스 세꼬스 이 알 마리스꼬.",
          "ko": "견과류와 해산물(갑각류) 알레르기가 있어요.",
          "vi": "Tôi bị dị ứng các loại hạt và hải sản có vỏ.",
          "en": "I'm allergic to nuts and shellfish."
        },
        {
          "text": "¿Lo puede preparar sin picante, por favor?",
          "pron": "로 뿌에데 쁘레빠라르 신 삐깐떼, 뽀르 파보르?",
          "ko": "맵지 않게 만들어 주시겠어요?",
          "vi": "Làm không cay giúp tôi được không ạ?",
          "en": "Could you prepare it without spice, please?"
        },
        {
          "text": "Para mí, el pollo a la plancha sin mantequilla.",
          "pron": "빠라 미, 엘 뽀요 아 라 쁠란차 신 만떼끼야.",
          "ko": "저는 버터 뺀 닭고기 구이로 주세요.",
          "vi": "Cho tôi gà áp chảo, không thêm bơ nhé.",
          "en": "For me, the grilled chicken with no butter."
        },
        {
          "text": "Una jarra de agua del grifo y más servilletas, por favor.",
          "pron": "우나 하라 데 아구아 델 그리포 이 마스 세르비예따스, 뽀르 파보르.",
          "ko": "수돗물(무료 물) 한 병이랑 냅킨 좀 더 주세요.",
          "vi": "Cho xin một bình nước lọc và thêm khăn giấy nhé.",
          "en": "A pitcher of tap water and more napkins, please."
        },
        {
          "text": "Perdón, ¿nos trae la cuenta, por favor?",
          "pron": "뻬르돈, 노스 뜨라에 라 꾸엔따, 뽀르 파보르?",
          "ko": "실례합니다, 계산서 좀 주세요.",
          "vi": "Xin lỗi, cho chúng tôi tính tiền ạ.",
          "en": "Excuse me, could you bring us the bill?"
        },
        {
          "text": "¿Podemos pagar por separado?",
          "pron": "뽀데모스 빠가르 뽀르 세빠라도?",
          "ko": "따로따로 계산할 수 있을까요?",
          "vi": "Chúng tôi trả tiền riêng được không ạ?",
          "en": "Can we pay separately?"
        },
        {
          "text": "¡Todo estaba delicioso! ¿Me lo pone para llevar?",
          "pron": "또도 에스따바 델리씨오소! 메 로 뽀네 빠라 예바르?",
          "ko": "정말 맛있었어요! 남은 음식 포장해 주시겠어요?",
          "vi": "Món nào cũng ngon! Gói mang về giúp tôi nhé.",
          "en": "Everything was delicious! Could you pack it to go?"
        }
      ]
    },
    "grammar": [
      {
        "title": "1. Ser vs Estar (둘 다 '~이다/있다')",
        "pattern": "Ser: 본질·신분·원산지·성격  |  Estar: 위치·일시적 상태·감정",
        "explainKo": "영어의 be동사가 스페인어에서는 둘로 나뉩니다. 변하지 않는 속성(국적·직업·재료)은 ser, 지금 위치하거나 바뀔 수 있는 상태(할인 중·피곤함·맵기)는 estar를 씁니다.",
        "explainVi": "Động từ 'to be' chia thành hai: 'ser' cho bản chất, quốc tịch, nghề nghiệp; 'estar' cho vị trí và trạng thái tạm thời (đang giảm giá, mệt, ở đâu).",
        "explainEn": "Spanish splits 'to be' into two verbs: ser for permanent identity/origin/traits, and estar for location and temporary conditions.",
        "examples": [
          {
            "text": "Soy alérgico a los cacahuetes.",
            "ko": "신체적 속성·특징 → ser (soy).",
            "vi": "Tôi bị dị ứng đậu phộng.",
            "en": "I am allergic to peanuts."
          },
          {
            "text": "¿Dónde está el probador?",
            "ko": "장소·위치 → estar (está).",
            "vi": "Phòng thử đồ ở đâu?",
            "en": "Where is the fitting room?"
          },
          {
            "text": "Este abrigo está rebajado.",
            "ko": "일시적인 할인 상태 → estar (está).",
            "vi": "Chiếc áo khoác này đang giảm giá.",
            "en": "This coat is on sale."
          }
        ]
      },
      {
        "title": "2. 명사의 성(남성/여성)과 수 일치",
        "pattern": "남성: el / un (-o)  |  여성: la / una (-a)  |  복수: los / las (-s/-es)",
        "explainKo": "스페인어 명사는 남성(보통 -o로 끝남)과 여성(보통 -a로 끝남)으로 나뉩니다. 관사와 형용사도 명사의 성·수에 맞춰 끝 글자가 바뀝니다.",
        "explainVi": "Danh từ có giống đực (thường tận cùng -o, đi với el/un) và giống cái (thường tận cùng -a, đi với la/una). Mạo từ và tính từ phải hợp giống và số với danh từ.",
        "explainEn": "Nouns are masculine (usually -o, el/un) or feminine (usually -a, la/una). Articles and adjectives agree in gender and number.",
        "examples": [
          {
            "text": "la chaqueta roja / las chaquetas rojas",
            "ko": "여성 단수/복수 일치.",
            "vi": "chiếc áo khoác đỏ / những chiếc áo khoác đỏ",
            "en": "the red jacket / the red jackets"
          },
          {
            "text": "el tomate maduro / los tomates maduros",
            "ko": "남성 단수/복수 일치.",
            "vi": "quả cà chua chín / những quả cà chua chín",
            "en": "the ripe tomato / the ripe tomatoes"
          },
          {
            "text": "una mesa para dos",
            "ko": "mesa는 여성 명사 → una.",
            "vi": "một bàn cho hai người",
            "en": "a table for two"
          }
        ]
      },
      {
        "title": "3. 공손한 요청 (¿Puede... / ¿Me pone...)",
        "pattern": "¿Puede(s) + 동사원형?  |  ¿Me + 동사(trae/pone/da)...?",
        "explainKo": "처음 보는 직원에게는 usted(존칭) 형태인 ¿Puede...?를 쓰면 공손합니다. 식당·시장에서는 '¿Me pone...?'(저에게 ~주실래요?)가 매우 자연스럽습니다.",
        "explainVi": "Với người lạ hoặc nhân viên, dùng dạng lịch sự usted (¿Puede...?). Trong quán ăn hay chợ, '¿Me pone...?' nghe rất tự nhiên.",
        "explainEn": "Use formal usted forms (¿Puede...?) with strangers and staff. '¿Me pone...?' is the everyday way to order food or items.",
        "examples": [
          {
            "text": "¿Puede hablar más despacio?",
            "ko": "더 천천히 말씀해 주시겠어요?",
            "vi": "Bạn có thể nói chậm hơn không?",
            "en": "Can you speak more slowly?"
          },
          {
            "text": "¿Me trae la cuenta, por favor?",
            "ko": "계산서 좀 갖다 주시겠어요?",
            "vi": "Cho tôi xin hóa đơn được không?",
            "en": "Could you bring me the bill?"
          },
          {
            "text": "¿Puedo pagar con tarjeta?",
            "ko": "카드로 결제해도 될까요?",
            "vi": "Tôi thanh toán bằng thẻ được không?",
            "en": "Can I pay by card?"
          }
        ]
      },
      {
        "title": "4. 현재형 규칙 동사 변화 (-ar / -er / -ir)",
        "pattern": "-ar: -o/-as/-a/-amos/-an  |  -er: -o/-es/-e/-emos/-en",
        "explainKo": "스페인어는 주어에 따라 동사 어미가 바뀌므로 주어를 생략하는 경우가 많습니다. 1인칭 단수는 항상 -o로 끝납니다.",
        "explainVi": "Đuôi động từ biến đổi theo chủ ngữ nên thường lược bỏ đại từ chủ ngữ. Ngôi thứ nhất số ít (tôi) ở thì hiện tại luôn kết thúc bằng -o.",
        "explainEn": "Verb endings indicate the subject, so subject pronouns are often dropped. Regular first-person singular (yo) ends in -o.",
        "examples": [
          {
            "text": "Hablo español un poco.",
            "ko": "hablar → hablo (나).",
            "vi": "Tôi nói được một chút tiếng Tây Ban Nha.",
            "en": "I speak a little Spanish."
          },
          {
            "text": "Compramos fruta en el mercado.",
            "ko": "comprar → compramos (우리).",
            "vi": "Chúng tôi mua trái cây ở chợ.",
            "en": "We buy fruit at the market."
          },
          {
            "text": "¿Aceptan tarjeta aquí?",
            "ko": "aceptar → aceptan (당신들/가게).",
            "vi": "Ở đây có nhận thẻ không?",
            "en": "Do you accept cards here?"
          }
        ]
      },
      {
        "title": "5. 현재진행형 (estar + -ando / -iendo)",
        "pattern": "estar + (-ar→-ando / -er,-ir→-iendo)",
        "explainKo": "바로 지금 하고 있는 동작을 말합니다. 쇼핑 중 가장 많이 쓰는 'Solo estoy mirando'(그냥 보는 중이에요)가 대표 예문입니다.",
        "explainVi": "Diễn tả hành động đang xảy ra ngay lúc nói. Câu 'Solo estoy mirando' (Tôi chỉ đang xem qua thôi) là ví dụ điển hình khi đi mua sắm.",
        "explainEn": "Express actions happening right now using estar + present participle (-ando / -iendo).",
        "examples": [
          {
            "text": "Solo estoy mirando, gracias.",
            "ko": "mirar → estoy mirando.",
            "vi": "Tôi chỉ đang xem thôi, cảm ơn.",
            "en": "I'm just looking, thank you."
          },
          {
            "text": "Estamos esperando una mesa.",
            "ko": "esperar → estamos esperando.",
            "vi": "Chúng tôi đang chờ bàn.",
            "en": "We are waiting for a table."
          },
          {
            "text": "Está comiendo paella.",
            "ko": "comer → está comiendo.",
            "vi": "Cô ấy/Anh ấy đang ăn paella.",
            "en": "He/She is eating paella."
          }
        ]
      },
      {
        "title": "6. 유무와 필요 (hay / tener / querer)",
        "pattern": "hay(~이 있다)  |  tengo(~을 가지고 있다)  |  quiero(~을 원한다)",
        "explainKo": "불특정 대상의 '있다/없다'는 hay 하나로 씁니다. '¿Hay mesa?'(자리 있나요?), '¿Tiene cambio?'(잔돈 있으세요?)처럼 바로 써먹을 수 있습니다.",
        "explainVi": "Dùng 'hay' khi hỏi có/không có nói chung (không đổi theo số ít/nhiều). Dùng 'tener' khi nói sở hữu và 'querer' khi nói mong muốn.",
        "explainEn": "Use invariable 'hay' for 'there is/are'. Use tener for possession and querer for wanting something.",
        "examples": [
          {
            "text": "¿Hay mucha espera hoy?",
            "ko": "오늘 대기가 많나요?",
            "vi": "Hôm nay có phải chờ lâu không?",
            "en": "Is there a long wait today?"
          },
          {
            "text": "¿Tiene cambio para veinte euros?",
            "ko": "20유로 잔돈 있으세요?",
            "vi": "Bạn có tiền lẻ đổi 20 euro không?",
            "en": "Do you have change for 20 euros?"
          },
          {
            "text": "Quisiera un café con leche.",
            "ko": "라떼(우유 커피) 한 잔 부탁해요. (quiero의 공손형).",
            "vi": "Cho tôi một ly cà phê sữa nhé.",
            "en": "I would like a coffee with milk."
          }
        ]
      }
    ],
    "vocabQuiz": [
      {
        "q": "식당에서 '계산서'를 뜻하는 스페인어 단어는?",
        "ttsText": "¿Nos trae la cuenta, por favor?",
        "choices": [
          "la carta",
          "la bolsa",
          "la mesa",
          "la cuenta"
        ],
        "answer": 3,
        "explain": "la cuenta는 계산서입니다. la carta는 메뉴판, la mesa는 테이블, la bolsa는 봉투입니다.",
        "choiceNotes": [
          "오답: la carta는 음식을 고르는 메뉴판입니다.",
          "오답: la bolsa는 물건을 담는 봉투·가방입니다.",
          "오답: la mesa는 식탁(테이블)입니다.",
          "정답: la cuenta는 식당 계산서입니다."
        ]
      },
      {
        "q": "옷 가게에서 '탈의실'은 무엇인가요?",
        "ttsText": "¿Dónde están los probadores?",
        "choices": [
          "los probadores",
          "los precios",
          "las tallas",
          "las bolsas"
        ],
        "answer": 0,
        "explain": "los probadores는 탈의실(probar: 입어 보다)을 뜻합니다.",
        "choiceNotes": [
          "정답: los probadores는 옷을 입어 보는(probar) 탈의실입니다.",
          "오답: los precios는 가격들입니다.",
          "오답: las tallas는 옷 사이즈들입니다.",
          "오답: las bolsas는 봉투들입니다."
        ]
      },
      {
        "q": "'거스름돈(잔돈)'에 해당하는 단어는?",
        "ttsText": "¿Tiene cambio para veinte euros?",
        "choices": [
          "recibo",
          "cambio",
          "efectivo",
          "talla"
        ],
        "answer": 1,
        "explain": "cambio는 잔돈/교환, efectivo는 현금, recibo는 영수증, talla는 옷 사이즈입니다.",
        "choiceNotes": [
          "오답: recibo는 결제 내역 영수증입니다.",
          "정답: cambio는 거스름돈(잔돈) 또는 교환을 뜻합니다.",
          "오답: efectivo는 현금입니다.",
          "오답: talla는 옷 사이즈입니다."
        ]
      },
      {
        "q": "'현금으로' 결제할 때 쓰는 단어는?",
        "ttsText": "¿Solo efectivo?",
        "choices": [
          "tarjeta",
          "descuento",
          "efectivo",
          "regalo"
        ],
        "answer": 2,
        "explain": "efectivo는 현금, tarjeta는 카드입니다.",
        "choiceNotes": [
          "오답: tarjeta는 신용/체크카드입니다.",
          "오답: descuento는 할인입니다.",
          "정답: efectivo는 현금 결제 시 쓰는 단어입니다.",
          "오답: regalo는 선물입니다."
        ]
      },
      {
        "q": "음식을 '맵지 않게' 해 달라고 할 때 쓰는 말은?",
        "ttsText": "Sin picante, por favor.",
        "choices": [
          "con azúcar",
          "muy caliente",
          "con sal",
          "sin picante"
        ],
        "answer": 3,
        "explain": "sin(~없이) + picante(매운맛) = 안 맵게입니다.",
        "choiceNotes": [
          "오답: con azúcar는 '설탕 넣어서'입니다.",
          "오답: muy caliente는 '매우 뜨겁게'입니다.",
          "오답: con sal은 '소금 넣어서'입니다.",
          "정답: sin(~없이) + picante(매운맛) = 안 맵게입니다."
        ]
      },
      {
        "q": "'para llevar'가 식당에서 뜻하는 바는?",
        "ttsText": "¿Me lo pone para llevar?",
        "choices": [
          "포장해 주세요",
          "여기서 먹을게요",
          "추천해 주세요",
          "물 더 주세요"
        ],
        "answer": 0,
        "explain": "para llevar(llevar: 가져가다)는 테이크아웃 포장을 뜻합니다.",
        "choiceNotes": [
          "정답: para llevar(가져가기 위해)는 테이크아웃 포장입니다.",
          "오답: '여기서 먹을게요'는 para comer aquí입니다.",
          "오답: '추천해 주세요'는 ¿Qué me recomienda?입니다.",
          "오답: '물 더 주세요'는 más agua, por favor입니다."
        ]
      },
      {
        "q": "'반품/환불'을 뜻하는 단어는?",
        "ttsText": "¿Cuál es la política de devoluciones?",
        "choices": [
          "desayuno",
          "devolución",
          "propina",
          "horario"
        ],
        "answer": 1,
        "explain": "devolución은 반품, cambio는 교환, propina는 팁입니다.",
        "choiceNotes": [
          "오답: desayuno는 아침 식사입니다.",
          "정답: devolución은 물건 반품·환불을 뜻합니다.",
          "오답: propina는 식당 팁입니다.",
          "오답: horario는 영업 시간입니다."
        ]
      },
      {
        "q": "시장에서 '잘 익은' 토마토를 고를 때 쓰는 형용사는?",
        "ttsText": "Póngame tomates maduros.",
        "choices": [
          "frío",
          "caro",
          "maduro",
          "roto"
        ],
        "answer": 2,
        "explain": "maduro는 과일·채소가 잘 익은 상태를 뜻합니다.",
        "choiceNotes": [
          "오답: frío는 '차가운'입니다.",
          "오답: caro는 '비싼'입니다.",
          "정답: maduro는 과일·채소가 잘 익은 상태입니다.",
          "오답: roto는 '망가진/부서진'입니다."
        ]
      },
      {
        "q": "옷이 '조금 끼다(작다)'는 표현은?",
        "ttsText": "Me queda un poco apretado.",
        "choices": [
          "grande",
          "limpio",
          "barato",
          "apretado"
        ],
        "answer": 3,
        "explain": "apretado는 옷이 꼭 끼는 상태, 반대는 grande/suelto입니다.",
        "choiceNotes": [
          "오답: grande는 '큰'입니다.",
          "오답: limpio는 '깨끗한'입니다.",
          "오답: barato는 '저렴한'입니다.",
          "정답: apretado는 옷이 몸에 꼭 끼어 작은 상태입니다."
        ]
      },
      {
        "q": "음식 알레르기로 '갑각류·해산물'을 뜻하는 단어는?",
        "ttsText": "Soy alérgico al marisco.",
        "choices": [
          "marisco",
          "pollo",
          "arroz",
          "pan"
        ],
        "answer": 0,
        "explain": "marisco는 해산물/갑각류, pollo는 닭고기, arroz는 쌀, pan은 빵입니다.",
        "choiceNotes": [
          "정답: marisco는 새우·게·조개 등 해산물/갑각류입니다.",
          "오답: pollo는 닭고기입니다.",
          "오답: arroz는 쌀(밥)입니다.",
          "오답: pan은 빵입니다."
        ]
      },
      {
        "q": "'Solo estoy mirando'의 자연스러운 뜻은?",
        "ttsText": "Solo estoy mirando por ahora, gracias.",
        "choices": [
          "지금 살게요",
          "그냥 둘러보는 중이에요",
          "가격 깎아 주세요",
          "문 닫았나요"
        ],
        "answer": 1,
        "explain": "mirar(보다)의 현재진행형으로 '그냥 구경 중이에요'라는 뜻입니다.",
        "choiceNotes": [
          "오답: '지금 살게요'는 lo llevo / voy a comprarlo입니다.",
          "정답: mirar(보다) 진행형으로 '그냥 둘러보는 중'입니다.",
          "오답: '가격 깎아 주세요'는 ¿puede hacer un descuento?입니다.",
          "오답: '문 닫았나요'는 ¿está cerrado?입니다."
        ]
      },
      {
        "q": "가게에서 '할인된' 상품을 가리키는 말은?",
        "ttsText": "¿Está rebajado este artículo?",
        "choices": [
          "cerrado",
          "ocupado",
          "rebajado",
          "mojado"
        ],
        "answer": 2,
        "explain": "rebajado는 가격을 낮춘(할인 중인) 상태를 뜻합니다.",
        "choiceNotes": [
          "오답: cerrado는 '닫힌(영업 종료)'입니다.",
          "오답: ocupado는 '사용 중인/바쁜'입니다.",
          "정답: rebajado는 가격이 내려간(할인 중인) 상태입니다.",
          "오답: mojado는 '젖은'입니다."
        ]
      }
    ],
    "grammarQuiz": [
      {
        "q": "빈칸에 알맞은 동사는?  ¿Dónde ___ los probadores?",
        "choices": [
          "están",
          "es",
          "son",
          "hay"
        ],
        "answer": 0,
        "explain": "위치를 묻는 문장이며 복수 주어(los probadores)이므로 estar의 복수형 están을 씁니다.",
        "choiceNotes": [
          "정답: 장소·위치 질문이고 주어가 복수(los probadores)이므로 estar 복수형 están입니다.",
          "오답: es는 본질·단수용 ser 동사라 위치에 못 씁니다.",
          "오답: son도 본질용 ser 동사라 장소 질문에 틀립니다.",
          "오답: hay는 특정 대상(los)이 아니라 불특정 대상 유무에 씁니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 동사는?  Yo ___ alérgico al marisco.",
        "choices": [
          "estoy",
          "soy",
          "hay",
          "tengo"
        ],
        "answer": 1,
        "explain": "알레르기 같은 신체적 특성은 ser 동사의 1인칭형 soy를 씁니다.",
        "choiceNotes": [
          "오답: estoy는 일시적 감정·위치용 estar 동사입니다.",
          "정답: 알레르기 같은 변하지 않는 신체 특성은 ser의 1인칭 soy를 씁니다.",
          "오답: hay는 '~이 있다'로 주어 yo와 맞지 않습니다.",
          "오답: tengo는 '가지고 있다'로 형용사 alérgico와 같이 안 씁니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 관사는?  ¿Tiene ___ chaqueta mediana?",
        "choices": [
          "un",
          "uno",
          "una",
          "los"
        ],
        "answer": 2,
        "explain": "chaqueta는 여성 단수 명사이므로 부정관사 una를 씁니다.",
        "choiceNotes": [
          "오답: un은 남성 단수 명사 앞 부정관사입니다.",
          "오답: uno는 숫자 '1' 대명사라 명사 앞에 못 씁니다.",
          "정답: chaqueta는 여성 단수 명사이므로 una가 정답입니다.",
          "오답: los는 남성 복수 정관사라 성·수가 모두 틀립니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 형태는?  Solo ___ mirando, gracias.",
        "choices": [
          "soy",
          "hay",
          "voy",
          "estoy"
        ],
        "answer": 3,
        "explain": "현재진행형은 estar + -ando/-iendo이므로 estoy가 알맞습니다.",
        "choiceNotes": [
          "오답: soy는 본질용 ser 동사라 진행형을 못 만듭니다.",
          "오답: hay는 진행형을 만들지 않습니다.",
          "오답: voy는 '가다(ir)'의 1인칭이라 여기선 틀립니다.",
          "정답: 현재진행형은 estar + -ando/-iendo이므로 estoy입니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 동사는?  ¿___ pagar con tarjeta?",
        "choices": [
          "Puedo",
          "Soy",
          "Estoy",
          "Hay"
        ],
        "answer": 0,
        "explain": "poder(할 수 있다)의 1인칭형 Puedo + 동사원형(pagar)입니다.",
        "choiceNotes": [
          "정답: poder(할 수 있다) 1인칭 Puedo + 동사원형(pagar)이 올바른 부탁 질문입니다.",
          "오답: Soy는 '~이다'라 동사원형 pagar와 이어지지 않습니다.",
          "오답: Estoy는 '~상태이다'라 결제 가능 질문이 안 됩니다.",
          "오답: Hay는 '~이 있다'라 문맥상 틀립니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  ___ mucha espera hoy?",
        "choices": [
          "Son",
          "Hay",
          "Está",
          "Tiene"
        ],
        "answer": 1,
        "explain": "불특정 대상의 유무('~이 있나요?')에는 hay를 씁니다.",
        "choiceNotes": [
          "오답: Son은 본질 서술용이라 '대기가 있나요?' 유무 질문에 틀립니다.",
          "정답: 불특정 대상의 유무(~이 있나요?)는 항상 hay를 씁니다.",
          "오답: Está는 이미 정해진 특정 대상의 위치용입니다.",
          "오답: Tiene는 주어가 3인칭 소유(~을 가졌다)라 맞지 않습니다."
        ]
      },
      {
        "q": "다음 중 형용사 성·수 일치가 올바른 것은?",
        "choices": [
          "los tomates maduras",
          "la chaqueta rojo",
          "los tomates maduros",
          "las bolsa grandes"
        ],
        "answer": 2,
        "explain": "tomates(남성 복수)와 maduros(남성 복수)가 정확히 일치합니다.",
        "choiceNotes": [
          "오답: tomates는 남성 복수인데 형용사 maduras가 여성 복수라 성이 틀립니다.",
          "오답: chaqueta는 여성 단수인데 형용사 rojo가 남성 단수라 성이 틀립니다.",
          "정답: los(남복) + tomates(남복) + maduros(남복)가 완벽히 일치합니다.",
          "오답: las(여복)와 bolsa(여단)의 수가 일치하지 않습니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  Nosotros ___ fruta en el mercado.",
        "choices": [
          "compro",
          "compras",
          "compran",
          "compramos"
        ],
        "answer": 3,
        "explain": "comprar의 nosotros(우리) 현재형은 compramos입니다.",
        "choiceNotes": [
          "오답: compro는 yo(나)용 변화입니다.",
          "오답: compras는 tú(너)용 변화입니다.",
          "오답: compran은 ellos/ustedes용 변화입니다.",
          "정답: nosotros(우리)의 -ar 현재형 어미는 -amos → compramos입니다."
        ]
      },
      {
        "q": "'계산서 좀 가져다 주세요'로 가장 자연스러운 공손한 문장은?",
        "choices": [
          "¿Me trae la cuenta, por favor?",
          "Yo la cuenta hoy.",
          "Está la cuenta?",
          "Cuenta rápido."
        ],
        "answer": 0,
        "explain": "traer의 usted 존칭형 '¿Me trae...?'가 식당에서 매우 정중하고 자연스럽습니다.",
        "choiceNotes": [
          "정답: ¿Me trae + 명사, por favor?는 가장 자연스러운 usted 존칭 식당 요청입니다.",
          "오답: 동사가 빠져 있어 문장이 성립하지 않습니다.",
          "오답: '계산서가 있나요?' 뜻으로 요청 표현이 아니며 어순도 어색합니다.",
          "오답: '계산서 빨리!'라는 반말 명령조라 무례합니다."
        ]
      },
      {
        "q": "빈칸에 알맞은 것은?  El artículo ___ rebajado.",
        "choices": [
          "es",
          "está",
          "soy",
          "hay"
        ],
        "answer": 1,
        "explain": "일시적 할인 상태는 estar 동사의 3인칭 단수형 está로 표현합니다.",
        "choiceNotes": [
          "오답: es는 영구적 본질이라 '일시적 세일 상태'에 어색합니다.",
          "정답: 할인 중인 일시적 상태는 estar 3인칭 단수 está를 씁니다.",
          "오답: soy는 1인칭 '나' 주어용 ser 동사입니다.",
          "오답: hay는 특정 주어(El artículo)와 함께 쓰지 않습니다."
        ]
      }
    ],
    "grammarTree": [
      {
        "stage": "1단계",
        "title": "명사의 성·수 일치와 관사 뼈대",
        "whyFirst": "스페인어는 모든 명사가 남성·여성으로 나뉘며, 관사와 형용사를 같이 맞춰야 기본 문장이 틀리지 않습니다.",
        "branches": [
          {
            "title": "남성 vs 여성 · 단수 vs 복수",
            "formula": "el/un (-o) · la/una (-a) · los/las (-s/-es)",
            "point": "명사 성별에 맞춰 관사와 형용사 끝을 똑같이 바꿉니다.",
            "example": "los tomates maduros",
            "exampleMeaning": "잘 익은 토마토들 (모두 남성 복수)"
          },
          {
            "title": "여성 옷·가게 명사 연습",
            "formula": "¿Tiene una chaqueta mediana?",
            "point": "chaqueta(재킷)는 여성이므로 una와 mediana 사용.",
            "example": "La camisa es muy bonita.",
            "exampleMeaning": "그 셔츠가 정말 예뻐요."
          },
          {
            "title": "명확한 발음 규칙",
            "formula": "모음·n·s 끝은 뒤에서 두 번째 음절 강세",
            "point": "강세 부호(á, é, í, ó, ú)가 있으면 그 음절을 세게 읽습니다.",
            "example": "Está aquí, en la estación.",
            "exampleMeaning": "여기 역에 있습니다."
          }
        ]
      },
      {
        "stage": "2단계",
        "title": "핵심 두 동사 (Ser vs Estar) & 현재형",
        "whyFirst": "둘 다 '~이다/있다'지만 본질(ser)과 위치·일시 상태(estar)를 구분하는 것이 스페인어의 심장입니다.",
        "branches": [
          {
            "title": "Ser (본질·신분·원산지·알레르기)",
            "formula": "soy / eres / es / somos / son",
            "point": "변하지 않는 성격·국적·체질(알레르기)에 씁니다.",
            "example": "Yo soy alérgico al marisco.",
            "exampleMeaning": "저는 갑각류 알레르기가 있어요."
          },
          {
            "title": "Estar (위치·일시 상태·할인)",
            "formula": "estoy / estás / está / estamos / están",
            "point": "장소·기분·세일 중 같은 현재 일시 상태에 씁니다.",
            "example": "¿Dónde están los probadores?",
            "exampleMeaning": "탈의실이 어디에 있나요?"
          },
          {
            "title": "현재진행형 (estar + -ando/-iendo)",
            "formula": "estar + (-ar→-ando / -er,-ir→-iendo)",
            "point": "지금 구경하는 중 같은 진행 동작을 표현합니다.",
            "example": "Solo estoy mirando, gracias.",
            "exampleMeaning": "그냥 둘러보는 중이에요, 감사합니다."
          }
        ]
      },
      {
        "stage": "3단계",
        "title": "규칙 동사 변화 (-ar / -er / -ir) 와 유무·필요",
        "whyFirst": "주어에 따라 동사 끝을 바꾸고 '있다/가지고 있다/원한다' 3대 동사만 알아도 일상 대화가 열립니다.",
        "branches": [
          {
            "title": "규칙 -ar 동사 현재 변화",
            "formula": "-o / -as / -a / -amos / -an",
            "point": "comprar(사다): compro, compras, compra, compramos.",
            "example": "Nosotros compramos fruta en el mercado.",
            "exampleMeaning": "우리는 시장에서 과일을 사요."
          },
          {
            "title": "유무 (hay) · 소유 (tener) · 희망 (querer)",
            "formula": "hay(~이 있다) · tengo(가지고 있다) · quiero(원한다)",
            "point": "불특정 대상이 있는지 물을 땐 무조건 hay.",
            "example": "¿Hay mucha espera hoy?",
            "exampleMeaning": "오늘 대기 시간이 긴가요?"
          },
          {
            "title": "부정문 만들기 (no + 동사)",
            "formula": "no + 동사 (동사 바로 앞에 no)",
            "point": "가장 간단한 부정: No quiero / No tengo.",
            "example": "No quiero picante, por favor.",
            "exampleMeaning": "매운 건 원하지 않아요."
          }
        ]
      },
      {
        "stage": "4단계",
        "title": "공손한 요청과 질문 패턴",
        "whyFirst": "usted 존칭과 poder 동사를 익히면 낯선 가게·식당에서도 품격 있게 소통할 수 있습니다.",
        "branches": [
          {
            "title": "가능 질문 (¿Puedo / ¿Puede?)",
            "formula": "¿Puedo + 동사원형?  |  ¿Puede + 동사원형?",
            "point": "카드 결제 가능 여부나 도움 요청에 필수.",
            "example": "¿Puedo pagar con tarjeta?",
            "exampleMeaning": "카드로 결제해도 될까요?"
          },
          {
            "title": "식당·매장 정중 요청 (¿Me trae/pone...?)",
            "formula": "¿Me + 동사(trae/pone/da) + 명사, por favor?",
            "point": "직역 '저에게 ~을 가져다주시겠어요?'.",
            "example": "¿Me trae la cuenta, por favor?",
            "exampleMeaning": "계산서 좀 가져다 주시겠어요?"
          },
          {
            "title": "결제·상태 핵심 표현",
            "formula": "efectivo(현금) · tarjeta(카드) · cambio(잔돈) · rebajado(할인)",
            "point": "계산할 때 영수증(recibo)·반품(devolución)까지 확인.",
            "example": "El artículo está rebajado.",
            "exampleMeaning": "이 상품은 할인 중입니다."
          }
        ]
      },
      {
        "stage": "5단계",
        "title": "상황별 실전 문장 조립 (시장·쇼핑·식당)",
        "whyFirst": "성·수 일치, ser/estar, 정중 요청을 묶어 실제 여행·생활 대사로 바로 씁니다.",
        "branches": [
          {
            "title": "시장 · 과일 고르기와 가격",
            "formula": "maduro(잘 익은) · barato(싼) · caro(비싼)",
            "point": "토마토·과일 성·수 일치를 연습하며 구매.",
            "example": "¿Tiene tomates maduros? ¿Cuánto cuesta?",
            "exampleMeaning": "잘 익은 토마토 있나요? 얼마예요?"
          },
          {
            "title": "쇼핑 · 탈의실과 사이즈",
            "formula": "los probadores · apretado(끼다) · devolución(반품)",
            "point": "복수 위치(están)와 일시 상태(está) 구분.",
            "example": "Me queda un poco apretado. ¿Hay talla más grande?",
            "exampleMeaning": "조금 끼네요. 더 큰 사이즈 있나요?"
          },
          {
            "title": "식당 · 맵기·알레르기·포장·계산",
            "formula": "sin picante · marisco · para llevar · la cuenta",
            "point": "주문부터 계산서까지 한 흐름으로 연습.",
            "example": "Sin picante, por favor. ¿Me pone para llevar?",
            "exampleMeaning": "안 맵게 해 주세요. 포장해 주실 수 있나요?"
          }
        ]
      }
    ]
  },
  "arch_mech": {
    "id": "arch_mech",
    "title": "건축기사 구조역학",
    "titleVi": "Cơ học kết cấu (KT Xây dựng)",
    "titleEn": "Structural Mechanics",
    "ttsLang": "ko-KR",
    "chapters": [
      {
        "id": "ch1",
        "title": "1. 힘의 평형과 지점 반력",
        "summary": "평면 내 모든 정정 구조물은 세 개의 정역학 평형방정식(ΣFx = 0, ΣFy = 0, ΣM = 0)을 만족한다. 힘의 합성·분해, 라미의 정리, 우력 모멘트의 성질과 지점 종류별 반력 수 및 판별식(m + r - 2j)을 정확히 익혀 반력 계산과 정정·부정정·불안정 판별을 수행한다.",
        "formulas": [
          {
            "name": "평면 힘의 평형방정식",
            "formula": "ΣFx = 0,  ΣFy = 0,  ΣM = 0",
            "note": "수평·수직 방향 힘의 합과 임의 점에 대한 모멘트 합이 각각 0"
          },
          {
            "name": "힘의 합력 (직교 분해)",
            "formula": "R = √((ΣFx)² + (ΣFy)²),  tan θ = ΣFy / ΣFx",
            "note": "여러 힘을 x·y 성분으로 분해한 뒤 합성할 때 사용"
          },
          {
            "name": "두 힘의 합성 (코사인 법칙)",
            "formula": "R = √(P₁² + P₂² + 2P₁P₂ cos α)",
            "note": "α는 두 힘 P₁과 P₂의 작용선 사이 각도"
          },
          {
            "name": "라미의 정리 (세 힘의 평형)",
            "formula": "P₁ / sin α = P₂ / sin β = P₃ / sin γ",
            "note": "한 점에 작용하는 동일 평면의 세 힘이 평형일 때, 각 각도는 맞은편 두 힘 사이의 각"
          },
          {
            "name": "우력 모멘트",
            "formula": "M = P × d",
            "note": "크기가 같고 방향이 반대인 두 평행력이 거리 d만큼 떨어져 형성하는 순수 회전효과(자유벡터)"
          },
          {
            "name": "바리뇽의 정리",
            "formula": "R × d = Σ(Fi × di)",
            "note": "합력의 모멘트는 각 분력의 모멘트 대수합과 같음"
          },
          {
            "name": "트러스 판별식",
            "formula": "n = m + r - 2j",
            "note": "m: 부재 수, r: 반력 수, j: 절점 수 (n = 0 정정, n > 0 n차 부정정, n < 0 불안정)"
          },
          {
            "name": "보·강절 라멘 판별식",
            "formula": "n = 3m + r - 3j - s",
            "note": "s: 내부 힌지 등 추가 조건식 수 (힌지에 k개 부재가 만나면 s = k - 1)"
          }
        ],
        "keyRules": [
          "외력(하중과 지점 반력)은 구조물 외부에서 작용하는 힘이며, 내력(축력·전단력·휨모멘트)은 부재를 절단했을 때 내부 단면에 생기는 저항력이다.",
          "지점 반력 수: 롤러(이동단) 1개(수직력), 힌지(회전단) 2개(수평력·수직력), 고정단 3개(수평력·수직력·모멘트).",
          "우력 모멘트는 기준점을 어디로 잡아도 크기와 회전 방향이 변하지 않는 자유벡터이며, 병진(수평·수직) 평형식 ΣFx, ΣFy에는 포함되지 않는다.",
          "판별식 n = 0은 정정 구조물이 되기 위한 필요조건일 뿐이며, 모든 반력선이 한 점에 모이거나 모두 평행하면 기하학적(외적) 불안정이 된다.",
          "라미의 정리는 동일 평면에서 한 점에 모이는 세 힘이 평형을 이룰 때만 적용한다."
        ],
        "workedExample": {
          "q": "지간 L = 6 m인 단순보(A단 힌지, B단 롤러)에서 A단으로부터 2 m 지점에 하향 집중하중 P = 12 kN, 4 m 지점에 시계방향 우력 모멘트 M₀ = 6 kN·m가 작용한다. 지점 반력 RA와 RB를 구하시오.",
          "steps": [
            "수평 외력이 없으므로 ΣFx = 0에서 A단 수평반력 HA = 0 kN이다.",
            "A점에 대한 모멘트 평형 ΣMA = 0(반시계방향 +)을 세운다: RB × 6 - 12 × 2 - 6 = 0 (우력 M₀ = 6 kN·m는 시계방향이므로 -6).",
            "방정식을 풀면 6RB = 30 → RB = 5 kN (상향).",
            "수직 방향 평형 ΣFy = 0(상향 +)을 세운다: RA + RB - 12 = 0 → RA = 12 - 5 = 7 kN (상향).",
            "검산(ΣMB = 0, 반시계방향 +): -RA × 6 + 12 × 4 - 6 = -42 + 48 - 6 = 0으로 일치한다."
          ],
          "ans": "RA = 7 kN (상향), RB = 5 kN (상향), HA = 0 kN"
        }
      },
      {
        "id": "ch2",
        "title": "2. 정정보의 부재력 (SFD · BMD)",
        "summary": "정정보 임의 단면의 전단력(V)과 휨모멘트(M) 분포를 전단력도(SFD)와 휨모멘트도(BMD)로 파악한다. 하중·전단력·휨모멘트의 미분 관계(dM/dx = V, dV/dx = -w)와 단순보·캔틸레버보의 대표 공식, 그리고 변곡점(M = 0) 판별이 핵심 출제 영역이다.",
        "formulas": [
          {
            "name": "하중·전단력·휨모멘트 미분 관계",
            "formula": "dV/dx = -w(x),  dM/dx = V(x),  d²M/dx² = -w(x)",
            "note": "SFD가 0을 지나는 지점(V = 0)에서 BMD가 극값(최대·최소)을 가짐"
          },
          {
            "name": "단순보 중앙 집중하중 P",
            "formula": "Vmax = P / 2,  Mmax = PL / 4",
            "note": "최대 휨모멘트는 중앙(x = L/2)에서 발생"
          },
          {
            "name": "단순보 편심 집중하중 P (a, b)",
            "formula": "RA = Pb / L,  RB = Pa / L,  Mmax = Pab / L",
            "note": "a + b = L이며 최대 휨모멘트는 하중 작용점에서 발생"
          },
          {
            "name": "단순보 전구간 등분포하중 w",
            "formula": "Vmax = wL / 2,  Mmax = wL² / 8",
            "note": "SFD는 1차 직선, BMD는 2차 포물선"
          },
          {
            "name": "단순보 한쪽 증가 삼각하중 (0 → w₀)",
            "formula": "RA = w₀L / 6,  RB = w₀L / 3,  Mmax = w₀L² / (9√3)",
            "note": "최대 휨모멘트 위치: 하중이 0인 A단에서 x = L / √3 ≈ 0.577L"
          },
          {
            "name": "단순보 대칭 삼각하중 (중앙 w₀)",
            "formula": "Vmax = w₀L / 4,  Mmax = w₀L² / 12",
            "note": "총 하중 W = w₀L / 2일 때 Mmax = WL / 6"
          },
          {
            "name": "캔틸레버보 자유단 집중하중 P",
            "formula": "Vmax = P,  Mmax = -PL",
            "note": "최대 휨모멘트는 고정단에서 발생(상부 인장 = 음의 모멘트)"
          },
          {
            "name": "캔틸레버보 전구간 등분포하중 w",
            "formula": "Vmax = wL,  Mmax = -wL² / 2",
            "note": "고정단에서 전단력·휨모멘트 모두 최대"
          },
          {
            "name": "캔틸레버보 삼각하중 (자유단 0 → 고정단 w₀)",
            "formula": "Vmax = w₀L / 2,  Mmax = -w₀L² / 6",
            "note": "총 하중 W = w₀L / 2가 고정단에서 L/3 위치에 작용"
          },
          {
            "name": "변곡점 조건",
            "formula": "M(x) = 0  (부호 반전 지점)",
            "note": "곡률이 0이 되며 상부 인장과 하부 인장이 전환되는 위치"
          }
        ],
        "keyRules": [
          "표준 부호 규약: 휨모멘트(+)는 하부 인장(오목한 처짐), 전단력(+)은 절단부 왼쪽이 위로·오른쪽이 아래로 작용, 축력(+)은 인장이다.",
          "집중하중 작용점에서 SFD는 하중 크기만큼 수직으로 단차(점프)가 생기고, BMD는 기울기가 변하는 꺾임점이 생긴다.",
          "우력 모멘트 작용점에서 SFD는 변화 없이 연속이고, BMD는 우력 크기만큼 수직으로 단차가 생긴다.",
          "등분포하중 구간에서 SFD는 기울기 -w인 직선이고 BMD는 2차 포물선이며, 삼각분포하중 구간에서 SFD는 2차 포물선, BMD는 3차 곡선이다.",
          "내민보(돌출보)는 지점 위에서 부(-)의 모멘트, 경간 중앙 부근에서 정(+)의 모멘트가 생겨 그 사이에 변곡점(M = 0)이 존재한다."
        ],
        "workedExample": {
          "q": "지간 L = 8 m인 단순보에 전구간 등분포하중 w = 4 kN/m와 중앙 집중하중 P = 10 kN이 동시에 작용할 때, 최대 전단력 Vmax와 최대 휨모멘트 Mmax를 구하시오.",
          "steps": [
            "대칭 하중이므로 양 지점 반력은 같다: RA = RB = wL/2 + P/2 = (4 × 8)/2 + 10/2 = 16 + 5 = 21 kN.",
            "최대 전단력은 지점 바로 안쪽에서 발생한다: Vmax = RA = 21 kN.",
            "중첩의 원리를 적용하면 최대 휨모멘트는 중앙(x = 4 m)에서 발생한다.",
            "등분포하중 성분: M₁ = wL²/8 = 4 × 8² / 8 = 32 kN·m.",
            "중앙 집중하중 성분: M₂ = PL/4 = 10 × 8 / 4 = 20 kN·m.",
            "합산 결과: Mmax = M₁ + M₂ = 32 + 20 = 52 kN·m."
          ],
          "ans": "Vmax = 21 kN, Mmax = 52 kN·m"
        }
      },
      {
        "id": "ch3",
        "title": "3. 정정 트러스 해법 (절점법 · 단면법)",
        "summary": "이상 트러스는 절점이 마찰 없는 힌지로 연결되고 하중이 절점에만 작용하여 모든 부재가 순수 축력(인장 또는 압축)만 받는다. 판별식(m + r - 2j)으로 차수를 확인하고, 영부재 판별 규칙으로 계산을 단축한 뒤 절점법과 리터(Ritter) 단면법으로 부재력을 산정한다.",
        "formulas": [
          {
            "name": "평면 트러스 판별식",
            "formula": "n = m + r - 2j",
            "note": "n = 0 정정, n > 0 n차 부정정, n < 0 불안정 (기본 지지 r = 3이면 m = 2j - 3)"
          },
          {
            "name": "입체 트러스 판별식",
            "formula": "n = m + r - 3j",
            "note": "공간 절점당 평형방정식 3개(ΣFx = ΣFy = ΣFz = 0)"
          },
          {
            "name": "절점법 평형방정식",
            "formula": "ΣFx = 0,  ΣFy = 0",
            "note": "미지 부재력이 2개 이하인 절점부터 순차적으로 계산"
          },
          {
            "name": "리터(Ritter) 단면법",
            "formula": "ΣFx = 0,  ΣFy = 0,  ΣM = 0",
            "note": "미지 부재 3개 이하를 절단하여 나머지 두 부재의 교점을 모멘트 중심으로 선택"
          },
          {
            "name": "경사재 축력 분력",
            "formula": "Fx = F cos θ = F(dx / L),  Fy = F sin θ = F(dy / L)",
            "note": "3:4:5 비율 삼각형이면 cos θ = 4/5 = 0.8, sin θ = 3/5 = 0.6"
          }
        ],
        "keyRules": [
          "영부재 규칙 ①: 외력이 없는 절점에 2개 부재가 일직선이 아닌 각도로 만나면 두 부재 모두 부재력이 0이다.",
          "영부재 규칙 ②: 외력이 없는 절점에 3개 부재가 모이고 그중 2개가 일직선이면, 나머지 1개 부재의 부재력은 0이다.",
          "영부재 규칙 ③: 외력이 작용하는 절점에 2개 부재가 만나고 외력이 한 부재의 방향과 같으면, 다른 1개 부재의 부재력은 0이다.",
          "부재력 가정 시 절점에서 바깥쪽으로 나가는 방향(인장 +)으로 놓고 풀면, 계산 결과가 양(+)이면 인장, 음(-)이면 압축이다.",
          "리터 단면법은 전체를 계산하지 않고 중앙 상·하현재나 특정 사재 한 개의 축력을 바로 구할 때 매우 효율적이다."
        ],
        "workedExample": {
          "q": "지간 16 m(4 m 간격 4패널), 높이 3 m인 대칭 프랫형 정정 트러스에서 하현재 절점은 A(0,0·힌지), E(4,0), D(8,0), F(12,0), B(16,0·롤러), 상현재 절점은 G(4,3), H(8,3), I(12,3)이며, 사재는 AG, GD, DI, IB이고 수직재는 GE, HD, IF이다. 상현재 절점에 하향 하중 PG = 15 kN, PH = 30 kN, PI = 15 kN이 작용할 때, 리터 단면법으로 부재 GH, ED, GD의 축력을 구하시오.",
          "steps": [
            "판별 검산: 부재 수 m = 13, 절점 수 j = 8, 반력 수 r = 3이므로 n = 13 + 3 - 2×8 = 0(정정 트러스).",
            "대칭 하중 총 60 kN이므로 지점 반력은 RA = RB = 30 kN (상향). 절점 E에는 외력이 없고 AE·ED가 일직선이므로 수직재 GE는 영부재(F_GE = 0)이다.",
            "패널 ED 구간(x = 4~8 m)을 수직으로 절단하여 부재 GH, GD, ED를 자르고 왼쪽 자유물체(절점 A, G)를 취한다. 모든 미지 부재력은 인장(+) 방향으로 가정한다.",
            "상현재 F_GH: GD와 ED의 교점 D(8,0)를 모멘트 중심으로 하여 ΣMD = 0(반시계방향 +): -30×8 + 15×4 - F_GH×3 = 0 → F_GH = -180/3 = -60 kN (압축).",
            "하현재 F_ED: GH와 GD의 교점 G(4,3)를 모멘트 중심으로 하여 ΣMG = 0(반시계방향 +): -30×4 + F_ED×3 = 0 → F_ED = +120/3 = +40 kN (인장).",
            "사재 F_GD (길이 5 m, sin θ = 3/5): ΣFy = 0(상향 +): 30 - 15 - F_GD×(3/5) = 0 → F_GD = +15 / 0.6 = +25 kN (인장).",
            "검산(ΣFx = 0): F_GH + F_GD×(4/5) + F_ED = -60 + 25×0.8 + 40 = -60 + 20 + 40 = 0으로 일치한다."
          ],
          "ans": "GH = 60 kN (압축), ED = 40 kN (인장), GD = 25 kN (인장)"
        }
      },
      {
        "id": "ch4",
        "title": "4. 단면의 성질 (도심 · 단면2차모멘트 · 단면계수)",
        "summary": "부재의 휨 강성(EI)과 휨응력(σ = M/Z), 좌굴 내력(r = √(I/A)), 편심하중 안전 범위(단면핵)는 모두 단면의 기하학적 성질로 결정된다. 기본 도형의 공식과 평행축 정리(I = Ic + Ad²), 그리고 합성 단면 계산 절차를 정확히 숙지해야 한다.",
        "formulas": [
          {
            "name": "도심 좌표",
            "formula": "x̄ = Σ(Ai·xi) / ΣAi,  ȳ = Σ(Ai·yi) / ΣAi",
            "note": "도심축에 대한 단면1차모멘트는 항상 0"
          },
          {
            "name": "직사각형 단면 (폭 b, 높이 h)",
            "formula": "Ix = bh³ / 12,  Zx = bh² / 6,  Ix0(밑변) = bh³ / 3",
            "note": "높이 h가 2배 되면 Ix는 8배, Zx는 4배 증가"
          },
          {
            "name": "삼각형 단면 (밑변 b, 높이 h)",
            "formula": "Ix = bh³ / 36,  Ix0(밑변) = bh³ / 12,  Zx = bh² / 24",
            "note": "도심은 밑변에서 h/3, 꼭짓점에서 2h/3 (최소 Zx는 2h/3 기준)"
          },
          {
            "name": "원형 단면 (지름 d)",
            "formula": "I = πd⁴ / 64,  Z = πd³ / 32,  Ip = πd⁴ / 32",
            "note": "Ip는 극단면2차모멘트(Ip = Ix + Iy)"
          },
          {
            "name": "중공 원형 단면 (외경 D, 내경 d)",
            "formula": "I = π(D⁴ - d⁴) / 64,  Z = π(D⁴ - d⁴) / (32D)",
            "note": "내·외경의 4제곱 차를 계산 (주의: (D - d)⁴가 아님)"
          },
          {
            "name": "평행축 정리 (슈타이너 정리)",
            "formula": "I = Ic + A·d²",
            "note": "Ic: 도심축 단면2차모멘트, d: 두 평행축 사이 거리"
          },
          {
            "name": "단면2차반경 (회전반경)",
            "formula": "r = √(I / A)",
            "note": "기둥의 세장비 λ = kl / r 산정에 사용 (기호 i 병용)"
          },
          {
            "name": "단면핵심거리 (편심 한계)",
            "formula": "e = Z / A",
            "note": "직사각형 h/6 (중앙 1/3), 원형 d/8 (지름 d/4 원), 마름모형 h/12"
          },
          {
            "name": "단면1차모멘트 (전단응력용)",
            "formula": "Q = A'·ȳ'",
            "note": "전단응력을 구할 위치 바깥쪽 면적 A'과 전체 도심축까지의 거리 ȳ'"
          }
        ],
        "keyRules": [
          "단면2차모멘트는 도심축을 기준으로 할 때 최소값이 되며, 도심축에서 거리 d만큼 이동할 때마다 A·d²만큼 커진다.",
          "직사각형 보에서는 폭 b를 키우는 것보다 춤(높이) h를 키우는 것이 휨 강성과 휨 내력에 훨씬 유리하다.",
          "삼각형 단면의 단면계수 Zx = bh²/24는 꼭짓점 측 최외연 거리(2h/3)를 기준으로 한 최소값이며, 밑변 측 기준은 bh²/12이다.",
          "단면핵(Core) 내부에 압축력이 작용하면 단면 전체에 압축응력만 생겨 인장응력이 발생하지 않는다.",
          "직사각형의 단면핵은 대각선 길이 b/3, h/3인 마름모 영역이고, 원형의 단면핵은 지름 d/4인 동심원이다."
        ],
        "workedExample": {
          "q": "상부 플랜지 180 mm × 40 mm, 하부 복부(웹) 60 mm × 120 mm인 T형 단면(전체 높이 160 mm)의 도심 위치(하단 기준 ȳ)와 도심축 단면2차모멘트 Ix를 구하시오.",
          "steps": [
            "두 직사각형으로 분할한다: 플랜지 A₁ = 180 × 40 = 7,200 mm² (y₁ = 120 + 20 = 140 mm), 웹 A₂ = 60 × 120 = 7,200 mm² (y₂ = 60 mm).",
            "전체 면적 A = 7,200 + 7,200 = 14,400 mm². 하단 기준 도심 ȳ = (7,200×140 + 7,200×60) / 14,400 = 100 mm.",
            "플랜지의 전체 도심축 단면2차모멘트(평행축 정리): I₁ = (180×40³)/12 + 7,200×(140 - 100)² = 960,000 + 11,520,000 = 12,480,000 mm⁴.",
            "웹의 전체 도심축 단면2차모멘트: I₂ = (60×120³)/12 + 7,200×(100 - 60)² = 8,640,000 + 11,520,000 = 20,160,000 mm⁴.",
            "합산: Ix = I₁ + I₂ = 12,480,000 + 20,160,000 = 32,640,000 mm⁴ = 3,264 cm⁴."
          ],
          "ans": "ȳ = 100 mm (하단 기준), Ix = 32,640,000 mm⁴ (3,264 cm⁴)"
        }
      },
      {
        "id": "ch5",
        "title": "5. 응력 · 변형률과 보의 처짐",
        "summary": "탄성 재료의 응력-변형률 관계(후크의 법칙), 보 단면의 휨응력과 전단응력 분포, 그리고 탄성곡선에 따른 처짐각·처짐량 공식을 다룬다. 특히 단위 환산(1 MPa = 1 N/mm², 1 kN·m = 10⁶ N·mm)과 하중·지지조건별 처짐 배수 비교가 자주 출제된다.",
        "formulas": [
          {
            "name": "수직응력과 수직변형률",
            "formula": "σ = P / A,  ε = ΔL / L",
            "note": "단위: 1 MPa = 1 N/mm² (변형률 ε은 무차원)"
          },
          {
            "name": "후크의 법칙과 축방향 신축량",
            "formula": "σ = E·ε,  δ = PL / (EA)",
            "note": "E: 탄성계수(영률), EA: 축강성"
          },
          {
            "name": "탄성계수·전단탄성계수·포아송비",
            "formula": "E = 2G(1 + ν),  ν = -εt / εl",
            "note": "일반 탄성체에서 0 ≤ ν ≤ 0.5 (강재 약 0.3)"
          },
          {
            "name": "보의 휨응력",
            "formula": "σ = My / I,  σmax = M / Z",
            "note": "중립축(y = 0)에서 0, 최외연에서 최대"
          },
          {
            "name": "보의 전단응력 (주라브스키 공식)",
            "formula": "τ = VQ / (Ib)",
            "note": "직사각형: τmax = (3/2)(V/A), 원형: τmax = (4/3)(V/A)"
          },
          {
            "name": "편심축력 합성응력",
            "formula": "σ = P/A ± M/Z  (직사각형: (P/A)(1 ± 6e/h))",
            "note": "e = h/6일 때 반대편 연단응력이 정확히 0"
          },
          {
            "name": "캔틸레버 자유단 집중하중 P",
            "formula": "θmax = PL² / (2EI),  δmax = PL³ / (3EI)",
            "note": "자유단에서 최대 처짐·최대 처짐각 발생"
          },
          {
            "name": "캔틸레버 전구간 등분포하중 w",
            "formula": "θmax = wL³ / (6EI),  δmax = wL⁴ / (8EI)",
            "note": "자유단에서 최대 발생"
          },
          {
            "name": "단순보 중앙 집중하중 P",
            "formula": "θmax = PL² / (16EI),  δmax = PL³ / (48EI)",
            "note": "θmax는 지점, δmax는 중앙에서 발생"
          },
          {
            "name": "단순보 전구간 등분포하중 w",
            "formula": "θmax = wL³ / (24EI),  δmax = 5wL⁴ / (384EI)",
            "note": "양단고정보 등분포하중 δmax = wL⁴ / (384EI)의 5배"
          },
          {
            "name": "양단고정보 처짐량",
            "formula": "집중 P: δmax = PL³ / (192EI),  등분포 w: δmax = wL⁴ / (384EI)",
            "note": "단순보 대비 집중하중 1/4, 등분포하중 1/5"
          }
        ],
        "keyRules": [
          "응력과 처짐 계산 전 모든 단위를 N과 mm로 통일하면 안전하다: 1 kN = 10³ N, 1 kN·m = 10⁶ N·mm, 1 kN/m = 1 N/mm, 1 MPa = 1 N/mm².",
          "직사각형 보에서 휨응력은 중립축에서 0·연단에서 최대이며, 전단응력은 연단에서 0·중립축에서 최대(평균 전단응력의 1.5배)이다.",
          "동일한 L, E, I, P일 때 처짐량 비: 캔틸레버 자유단 : 단순보 중앙 : 양단고정보 중앙 = 1/3 : 1/48 : 1/192 = 64 : 4 : 1 (캔틸레버는 단순보의 16배).",
          "동일한 L, E, I, w일 때 처짐량 비: 캔틸레버 : 단순보 : 양단고정보 = 1/8 : 5/384 : 1/384 = 48 : 5 : 1.",
          "중첩의 원리는 재료가 탄성 한도 내에 있고 변형이 미소할 때만 성립한다."
        ],
        "workedExample": {
          "q": "지간 L = 4 m인 직사각형 단순보(폭 b = 150 mm, 높이 h = 300 mm, 탄성계수 E = 10,000 MPa)에 전구간 등분포하중 w = 9 kN/m가 작용한다. 최대 휨응력 σmax, 최대 전단응력 τmax, 중앙 최대 처짐량 δmax를 구하시오.",
          "steps": [
            "단위 통일: L = 4,000 mm, w = 9 kN/m = 9 N/mm, A = 150 × 300 = 45,000 mm².",
            "단면 성질: Z = bh²/6 = 150×300²/6 = 2,250,000 mm³, I = bh³/12 = 150×300³/12 = 337,500,000 mm⁴.",
            "최대 부재력: Vmax = wL/2 = 9×4,000/2 = 18,000 N (18 kN), Mmax = wL²/8 = 9×4,000²/8 = 18,000,000 N·mm (18 kN·m).",
            "최대 휨응력: σmax = Mmax / Z = 18,000,000 / 2,250,000 = 8.0 MPa.",
            "최대 전단응력: τmax = 1.5 × (Vmax / A) = 1.5 × (18,000 / 45,000) = 0.6 MPa.",
            "중앙 최대 처짐량: δmax = 5wL⁴ / (384EI) = (5 × 9 × 4,000⁴) / (384 × 10,000 × 337,500,000) = 80 / 9 ≈ 8.89 mm."
          ],
          "ans": "σmax = 8.0 MPa, τmax = 0.6 MPa, δmax ≈ 8.89 mm"
        }
      },
      {
        "id": "ch6",
        "title": "6. 기둥의 좌굴 (오일러 공식)과 부정정 구조물",
        "summary": "세장한 기둥이 재료 항복 전에 횡방향으로 휘는 좌굴 현상을 오일러 공식과 세장비(λ = kl/r)로 해석한다. 이어서 부정정 구조물의 대표 해법인 처짐각법, 모멘트분배법(강비·분배율·전달계수), 최소일의 원리(변형에너지법)의 핵심 원리와 공식을 정리한다.",
        "formulas": [
          {
            "name": "오일러 좌굴하중",
            "formula": "Pcr = π²EI / (kl)² = π²EA / λ²",
            "note": "I는 반드시 최소 단면2차모멘트(Imin, 약축) 적용"
          },
          {
            "name": "오일러 좌굴응력 (임계응력)",
            "formula": "σcr = Pcr / A = π²E / λ²",
            "note": "비례한도(탄성 범위) 내에서 좌굴하는 장주에만 성립"
          },
          {
            "name": "세장비와 유효좌굴길이",
            "formula": "λ = lk / r = kl / r,  r = √(I / A)",
            "note": "최대 세장비(λmax) 방향에서 먼저 좌굴 발생"
          },
          {
            "name": "지지조건별 유효좌굴길이계수 k",
            "formula": "양단 힌지 1.0 | 양단 고정 0.5 | 고정-힌지 0.7 | 고정-자유 2.0",
            "note": "동일 l에서 Pcr 비 = 1 : 4 : 2 : 0.25 (= 4 : 16 : 8 : 1)"
          },
          {
            "name": "부정정 차수 (강절 라멘·골조)",
            "formula": "n = 3m + r - 3j - s",
            "note": "m: 부재 수, r: 반력 수, j: 절점 수, s: 내부 힌지 조건식 수"
          },
          {
            "name": "처짐각법 기본식 (A단 기준)",
            "formula": "MAB = 2EK(2θA + θB - 3R) + CAB",
            "note": "K = I/L(강비), R = Δ/L(부재각), CAB: 고정단 모멘트 (시계방향 +)"
          },
          {
            "name": "대표 고정단 모멘트 (CAB, CBA)",
            "formula": "중앙 집중 P: ±PL/8,  전구간 등분포 w: ±wL²/12",
            "note": "부호는 건축 표준(시계방향 +): A단 -값, B단 +값"
          },
          {
            "name": "모멘트분배법 분배율과 전달계수",
            "formula": "DFi = Ki / ΣK,  COF = +1/2 (원단 고정) / 0 (원단 힌지)",
            "note": "수정 강비: 원단 고정 K = I/L, 원단 힌지 K' = 0.75(I/L)"
          },
          {
            "name": "최소일의 원리 (카스틸리아노 제2정리)",
            "formula": "∂U / ∂Xi = 0  (U = ∫N²dx/(2EA) + ∫M²dx/(2EI))",
            "note": "부정정력 Xi에 대해 전체 변형에너지 U를 편미분하면 0"
          }
        ],
        "keyRules": [
          "기둥의 좌굴은 단면의 강축이 아니라 최소 단면2차모멘트(Imin, 약축) 방향, 즉 최대 세장비 방향으로 발생한다.",
          "유효좌굴길이계수 k가 절반이 되면(예: 양단 힌지 → 양단 고정) 좌굴하중 Pcr은 4배로 증가한다.",
          "동일 길이·단면 기둥의 좌굴하중 크기 순서: 자유-고정(1) < 힌지-힌지(4) < 고정-힌지(8) < 고정-고정(16).",
          "모멘트분배법에서 한 절점에 모인 모든 부재의 분배율 합은 항상 ΣDF = 1.0이며, 고정단 지점의 분배율은 DF = 0(강성 무한대)이다.",
          "처짐각법 건축 표준 부호 규약에서 절점에 작용하는 시계방향 모멘트, 시계방향 절점회전각(θ), 시계방향 부재각(R)을 모두 (+)로 둔다.",
          "부정정 구조물은 하중 재분배로 안전성이 높고 처짐이 작지만, 지점 침하나 온도 변화만으로도 부가 응력이 발생한다."
        ],
        "workedExample": {
          "q": "길이 l = 4 m, 단면적 A = 4,000 mm², 최소 단면2차모멘트 I = 8 × 10⁶ mm⁴, 탄성계수 E = 200,000 MPa인 강재 기둥의 양단 힌지 조건 오일러 좌굴하중 Pcr(kN), 세장비 λ, 그리고 양단 고정으로 변경했을 때의 좌굴하중을 구하시오.",
          "steps": [
            "단면2차반경: r = √(I / A) = √(8×10⁶ / 4,000) = √2,000 ≈ 44.72 mm.",
            "양단 힌지(k = 1.0) 세장비: λ = kl / r = (1.0 × 4,000) / 44.72 ≈ 89.44.",
            "양단 힌지 오일러 좌굴하중: Pcr = π²EI / (kl)² = π² × 200,000 × (8×10⁶) / 4,000² = 986,960 N ≈ 986.96 kN (π² ≈ 9.87 근사 시 987 kN).",
            "검산(임계응력): σcr = Pcr / A = 986,960 / 4,000 ≈ 246.74 MPa로 일반 구조용 강재(예: SS275 항복강도 275 MPa)보다 작아 탄성 좌굴 구간에 해당한다.",
            "양단 고정(k = 0.5) 조건: 유효길이가 절반(2,000 mm)이므로 좌굴하중은 4배 증가한다 → Pcr(고정) = 4 × 986.96 ≈ 3,947.84 kN."
          ],
          "ans": "λ ≈ 89.44, Pcr(양단 힌지) ≈ 986.96 kN, Pcr(양단 고정) ≈ 3,947.84 kN"
        }
      }
    ],
    "examQuiz": [
      {
        "chapter": "1. 힘의 평형과 지점 반력",
        "q": "지간 L = 10 m인 단순보(A단 힌지, B단 롤러)에서 A단으로부터 3 m 지점에 하향 집중하중 P = 20 kN, 7 m 지점에 시계방향 우력 모멘트 M₀ = 20 kN·m가 작용한다. B단 수직 반력 RB의 크기는?",
        "choices": [
          "4 kN",
          "6 kN",
          "8 kN",
          "10 kN"
        ],
        "answer": 2,
        "explain": "A점 기준 모멘트 평형 ΣMA = 0(반시계방향 +): RB × 10 - 20 × 3 - 20 = 0 → 10RB = 80 → RB = 8 kN (상향). 참고로 RA = 20 - 8 = 12 kN이다.",
        "choiceNotes": [
          "오답: RB × 10 = 40으로 잘못 계산한 값입니다(하중 모멘트 20×3=60과 우력 20을 둘 다 시계방향으로 더해야 합니다).",
          "오답: 우력 모멘트 20 kN·m를 빼먹고 60 ÷ 10 = 6으로 구한 실수입니다.",
          "정답: ΣMA = 0(반시계 +): RB×10 - 20×3 - 20 = 0 → 10RB = 80 → RB = 8 kN입니다.",
          "오답: 총하중 20 kN의 절반(10 kN)으로 착각한 값입니다."
        ]
      },
      {
        "chapter": "1. 힘의 평형과 지점 반력",
        "q": "수평선과 각각 30° 각도를 이루는 대칭 두 케이블이 수직 하중 W = 100 kN을 매달고 평형을 유지하고 있다. 각 케이블에 작용하는 인장력 T의 크기는?",
        "choices": [
          "50 kN",
          "57.7 kN",
          "86.6 kN",
          "100 kN"
        ],
        "answer": 3,
        "explain": "수직 평형 ΣFy = 0: 2T sin 30° = 100 → 2T × 0.5 = 100 → T = 100 kN. 라미의 정리로도 두 케이블 사이 각과 케이블-하중 사이 각이 모두 120°이므로 T / sin 120° = 100 / sin 120° → T = 100 kN이 된다.",
        "choiceNotes": [
          "오답: sin 30° 대신 1(수직 그대로)로 계산해 W/2 = 50 kN으로 착각한 오류입니다.",
          "오답: 100 / √3 = 57.7 kN은 60° 경사일 때의 값(2T sin 60° = 100)입니다.",
          "오답: 100 × cos 30° = 86.6 kN은 수평성분 공식 혼동입니다.",
          "정답: ΣFy = 0 → 2T sin 30° = 100 → T = 100 kN (sin 30° = 0.5)."
        ]
      },
      {
        "chapter": "1. 힘의 평형과 지점 반력",
        "q": "모든 기둥 하단이 고정단인 1층 2경간 강절 라멘(기둥 3개, 보 2개, 절점 6개)의 한 보 중앙에 내부 힌지 1개가 설치되어 있다. 이 구조물의 부정정 차수는?",
        "choices": [
          "3차 부정정",
          "4차 부정정",
          "5차 부정정",
          "6차 부정정"
        ],
        "answer": 2,
        "explain": "부재 수 m = 5, 절점 수 j = 6, 반력 수 r = 3×3 = 9, 내부 힌지 조건식 수 s = 1이다. n = 3m + r - 3j - s = 3(5) + 9 - 3(6) - 1 = 15 + 9 - 18 - 1 = 5차 부정정이다. (내부 힌지에서 보를 나누어 m = 6, j = 7로 세어도 18 + 9 - 21 - 1 = 5로 동일)",
        "choiceNotes": [
          "오답: 내부 힌지 조건식 s = 1 외에 추가 차수를 잘못 더 뺀 값입니다.",
          "오답: 고정단 반력 수(9)나 부재 수(5)를 1개 적게 센 오류입니다.",
          "정답: m=5, r=9, j=6, s=1 → n = 3(5)+9-3(6)-1 = 5차 부정정입니다.",
          "오답: 내부 힌지 조건식 s = 1을 빼지 않아 1차 더 크게 나온 값입니다."
        ]
      },
      {
        "chapter": "2. 정정보의 부재력 (SFD · BMD)",
        "q": "지간 L = 6 m인 단순보에 하중이 A단에서 0, B단에서 w₀ = 12 kN/m로 선형 증가하는 삼각분포하중이 작용할 때, 이 보에 발생하는 최대 휨모멘트 Mmax는 약 얼마인가?",
        "choices": [
          "27.71 kN·m",
          "36.00 kN·m",
          "48.00 kN·m",
          "54.00 kN·m"
        ],
        "answer": 0,
        "explain": "한쪽 증가 삼각분포하중 단순보의 최대 휨모멘트 공식은 Mmax = w₀L² / (9√3)이다. 대입하면 12 × 6² / (9√3) = 48 / √3 = 16√3 ≈ 27.71 kN·m이다. (위치: A단에서 x = 6/√3 ≈ 3.46 m)",
        "choiceNotes": [
          "정답: 삼각분포하중 단순보 Mmax = w₀L²/(9√3) = 12×36/(9√3) = 16√3 ≈ 27.71 kN·m입니다.",
          "오답: 36 kN·m는 삼각하중을 w₀L/2 대신 잘못 근사한 값입니다.",
          "오답: 48 kN·m는 12×6²/9처럼 분모 √3을 누락한 오류입니다.",
          "오답: 54 kN·m는 등분포하중 공식 wL²/8 = 12×36/8을 잘못 쓴 값입니다."
        ]
      },
      {
        "chapter": "2. 정정보의 부재력 (SFD · BMD)",
        "q": "지점 A와 B 사이 거리가 6 m이고 B단 오른쪽으로 3 m 돌출된 내민보 ABC 전구간(9 m)에 등분포하중 w = 4 kN/m가 작용한다. 휨모멘트가 0이 되는 변곡점은 지점 B로부터 왼쪽으로 얼마 떨어진 위치에 있는가?",
        "choices": [
          "1.5 m",
          "2.0 m",
          "2.5 m",
          "3.0 m"
        ],
        "answer": 0,
        "explain": "총 하중 W = 4 × 9 = 36 kN이 x = 4.5 m(A 기준)에 작용한다. ΣMB = 0에서 RA × 6 = 36 × 1.5 → RA = 9 kN. AB 구간(0 ≤ x ≤ 6)의 모멘트 식 M(x) = 9x - 2x² = x(9 - 2x) = 0에서 x = 4.5 m(A 기준)이므로 B단 왼쪽 6 - 4.5 = 1.5 m 위치이다.",
        "choiceNotes": [
          "정답: 총하중 36 kN(x=4.5m), ΣMB=0에서 RA=9 kN. M(x)=9x-2x²=0 → x=4.5 m이므로 B 왼쪽 6-4.5 = 1.5 m입니다.",
          "오답: 2.0 m는 등분포하중 2차식 근사 실수입니다.",
          "오답: 2.5 m는 RA를 잘못 계산해 변곡점을 틀린 값입니다.",
          "오답: 3.0 m는 AB 구간 중앙(L/2)으로 착각한 값입니다."
        ]
      },
      {
        "chapter": "2. 정정보의 부재력 (SFD · BMD)",
        "q": "길이 L = 4 m인 캔틸레버보에 전구간 등분포하중 w = 5 kN/m와 자유단 하향 집중하중 P = 10 kN이 동시에 작용할 때, 고정단에 발생하는 최대 휨모멘트의 크기는?",
        "choices": [
          "60 kN·m",
          "80 kN·m",
          "100 kN·m",
          "120 kN·m"
        ],
        "answer": 1,
        "explain": "고정단 휨모멘트 크기는 중첩의 원리로 M = wL²/2 + PL = (5 × 4²)/2 + 10 × 4 = 40 + 40 = 80 kN·m이다. (부호는 상부 인장이므로 -80 kN·m)",
        "choiceNotes": [
          "오답: 60 kN·m는 집중하중을 P×L/2로 잘못 계산한 값입니다.",
          "정답: 중첩의 원리 M = wL²/2 + PL = 5×16/2 + 10×4 = 40 + 40 = 80 kN·m입니다.",
          "오답: 100 kN·m는 40 + 60 등 등분포 계수 오류입니다.",
          "오답: 120 kN·m는 등분포 공식 분모 2를 빼먹고 wL² + PL로 계산한 오류입니다."
        ]
      },
      {
        "chapter": "3. 정정 트러스 해법 (절점법 · 단면법)",
        "q": "이상 정정 트러스에서 영부재(축력이 0인 부재)에 관한 설명으로 틀린 것은?",
        "choices": [
          "외력이 없는 절점에 2개 부재가 일직선이 아닌 각도로 만나면 두 부재 모두 영부재이다.",
          "외력이 없는 절점에 3개 부재가 모이고 그중 2개가 일직선이면 나머지 1개 부재는 영부재이다.",
          "2개 부재가 모인 절점에 한 부재와 같은 방향으로 외력이 작용하면 다른 1개 부재는 영부재이다.",
          "외력이 작용하는 절점에 3개 부재가 모이고 그중 2개가 일직선이면 나머지 1개 부재는 항상 영부재이다."
        ],
        "answer": 3,
        "explain": "3개 부재 중 2개가 일직선일 때, 외력이 없거나 외력이 일직선 부재 방향으로만 작용하면 나머지 1개 부재가 영부재이다. 외력이 일직선에 직교·경사 성분을 가지면 나머지 부재가 그 성분을 저항해야 하므로 영부재가 되지 않는다.",
        "choiceNotes": [
          "오답: 옳은 설명입니다. 2개 부재가 각을 이루고 외력이 없으면 평형방정식상 둘 다 0이 됩니다.",
          "오답: 옳은 설명입니다. 일직선 두 부재에 직교하는 방향 성분을 상쇄할 힘이 없으므로 나머지 1개는 0입니다.",
          "오답: 옳은 설명입니다. 외력과 같은 방향 부재가 외력을 다 받으므로 다른 부재는 0입니다.",
          "정답(틀린 설명): 외력이 일직선에 수직·경사 성분을 가지면 나머지 1개 부재가 그 힘을 받아야 하므로 영부재가 아닙니다."
        ]
      },
      {
        "chapter": "3. 정정 트러스 해법 (절점법 · 단면법)",
        "q": "지간 8 m, 중앙 높이 3 m인 대칭 삼각형 정정 트러스(A(0,0) 힌지, B(8,0) 롤러, D(4,0), C(4,3), 부재 AC·CB·AD·DB·CD)에서 하현재 중앙 절점 D에 하향 집중하중 P = 24 kN이 작용할 때, 경사재 AC의 축력은?",
        "choices": [
          "16 kN (압축)",
          "20 kN (압축)",
          "20 kN (인장)",
          "24 kN (압축)"
        ],
        "answer": 1,
        "explain": "대칭이므로 RA = RB = 12 kN. 사재 AC 길이 = √(4² + 3²) = 5 m (sin θ = 3/5, cos θ = 4/5). 절점 A에서 ΣFy = 0: 12 + F_AC × (3/5) = 0 → F_AC = -20 kN (압축). (참고: F_AD = +16 kN 인장)",
        "choiceNotes": [
          "오답: 16 kN은 수평 하현재 F_AD(인장)의 크기입니다.",
          "정답: 대칭 RA=12 kN, 사재 AC는 3:4:5(sin θ=3/5) → 12 + F_AC×(3/5)=0 → F_AC = -20 kN(압축).",
          "오답: 크기는 20 kN이 맞지만 부호(압축 vs 인장)가 반대입니다.",
          "오답: 24 kN은 절점 하중 P를 그대로 부재력으로 착각한 값입니다."
        ]
      },
      {
        "chapter": "4. 단면의 성질 (도심 · 단면2차모멘트 · 단면계수)",
        "q": "외측 폭 B = 200 mm, 외측 높이 H = 300 mm이고 내측 중공부 폭 b = 120 mm, 높이 h = 200 mm인 대칭 중공 직사각형 단면의 도심축 단면2차모멘트 Ix는?",
        "choices": [
          "37,000 cm⁴",
          "41,000 cm⁴",
          "45,000 cm⁴",
          "53,000 cm⁴"
        ],
        "answer": 0,
        "explain": "Ix = (BH³ - bh³) / 12 = (200 × 300³ - 120 × 200³) / 12 = (5,400,000,000 - 960,000,000) / 12 = 450,000,000 - 80,000,000 = 370,000,000 mm⁴ = 37,000 cm⁴이다. (1 cm⁴ = 10⁴ mm⁴)",
        "choiceNotes": [
          "정답: Ix = (200×300³ - 120×200³)/12 = 450×10⁶ - 80×10⁶ = 370×10⁶ mm⁴ = 37,000 cm⁴입니다.",
          "오답: 단위 환산 또는 내부 중공부 세제곱 계산 오차입니다.",
          "오답: 45,000 cm⁴는 내측 중공부를 빼지 않은 꽉 찬 외측 단면 값입니다.",
          "오답: 53,000 cm⁴는 중공부를 빼는 대신 더한 부호 오류입니다."
        ]
      },
      {
        "chapter": "4. 단면의 성질 (도심 · 단면2차모멘트 · 단면계수)",
        "q": "폭 b = 200 mm, 높이 h = 300 mm인 직사각형 단주에 압축력 P = 300 kN이 높이 방향 도심에서 e = 75 mm 편심되어 작용한다. 단면의 최대 압축응력과 반대편 연단응력은? (압축 +, 인장 -)",
        "choices": [
          "최대 압축 10.0 MPa, 반대편 0 MPa",
          "최대 압축 12.5 MPa, 반대편 -2.5 MPa (인장)",
          "최대 압축 15.0 MPa, 반대편 -5.0 MPa (인장)",
          "최대 압축 7.5 MPa, 반대편 +2.5 MPa (압축)"
        ],
        "answer": 1,
        "explain": "핵심거리 h/6 = 50 mm보다 편심 e = 75 mm가 크므로 반대편에 인장이 발생한다. σ = (P/A)(1 ± 6e/h). P/A = 300,000 / 60,000 = 5.0 MPa, 6e/h = 6×75/300 = 1.5. 따라서 σmax = 5.0×(1 + 1.5) = 12.5 MPa (압축), σmin = 5.0×(1 - 1.5) = -2.5 MPa (인장).",
        "choiceNotes": [
          "오답: 10.0과 0 MPa는 편심 e = h/6 = 50 mm(핵 경계)일 때의 값입니다.",
          "정답: e=75 mm > h/6=50 mm. P/A=5.0 MPa, 6e/h=1.5 → 최대 5×2.5=12.5 MPa(압축), 최소 5×(-0.5)=-2.5 MPa(인장).",
          "오답: 15.0과 -5.0 MPa는 6e/h를 2.0으로 잘못 계산한 값입니다.",
          "오답: 7.5와 +2.5 MPa는 6e/h 대신 3e/h(계수 2배 누락)로 계산한 오류입니다."
        ]
      },
      {
        "chapter": "5. 응력 · 변형률과 보의 처짐",
        "q": "길이 L₁ = 1,000 mm, 단면적 A₁ = 200 mm² 구간과 길이 L₂ = 1,000 mm, 단면적 A₂ = 400 mm² 구간이 직렬로 연결된 강봉(E = 200,000 MPa)에 인장력 P = 40 kN이 작용할 때, 총 신축량 δ는?",
        "choices": [
          "0.75 mm",
          "1.0 mm",
          "1.5 mm",
          "2.0 mm"
        ],
        "answer": 2,
        "explain": "각 구간의 신축량을 합산한다. δ₁ = PL₁/(EA₁) = (40,000 × 1,000)/(200,000 × 200) = 1.0 mm. δ₂ = PL₂/(EA₂) = (40,000 × 1,000)/(200,000 × 400) = 0.5 mm. 따라서 총 신축량 δ = 1.0 + 0.5 = 1.5 mm이다.",
        "choiceNotes": [
          "오답: 0.75 mm는 두 구간 면적의 평균(300 mm²)을 잘못 적용한 오류입니다.",
          "오답: 1.0 mm는 1번 구간 신축량(δ₁)만 구하고 δ₂를 빼먹은 값입니다.",
          "정답: δ = δ₁ + δ₂ = PL₁/(EA₁) + PL₂/(EA₂) = 1.0 + 0.5 = 1.5 mm입니다.",
          "오답: 2.0 mm는 두 구간을 모두 작은 단면적(A₁=200 mm²)으로 계산한 오류입니다."
        ]
      },
      {
        "chapter": "5. 응력 · 변형률과 보의 처짐",
        "q": "폭 b = 100 mm, 높이 h = 200 mm인 직사각형 보의 단면에 최대 전단력 V = 30 kN이 작용할 때, 중립축에서의 최대 전단응력 τmax는?",
        "choices": [
          "1.50 MPa",
          "2.00 MPa",
          "2.25 MPa",
          "3.00 MPa"
        ],
        "answer": 2,
        "explain": "직사각형 단면의 최대 전단응력은 평균 전단응력의 1.5배이다. A = 100 × 200 = 20,000 mm², τavg = V/A = 30,000 / 20,000 = 1.50 MPa, τmax = 1.5 × 1.50 = 2.25 MPa.",
        "choiceNotes": [
          "오답: 1.50 MPa는 평균 전단응력 τavg = V/A입니다(직사각형 최대 전단응력은 1.5배).",
          "오답: 2.00 MPa는 계수 1.5 대신 원형 단면 계수(4/3=1.33)를 잘못 섞은 값입니다.",
          "정답: τavg = 30,000 / 20,000 = 1.50 MPa → τmax = 1.5 × 1.50 = 2.25 MPa입니다.",
          "오답: 3.00 MPa는 계수 1.5 대신 2.0배를 곱한 오류입니다."
        ]
      },
      {
        "chapter": "5. 응력 · 변형률과 보의 처짐",
        "q": "지간 L = 4 m인 단순보(E = 200,000 MPa, I = 8 × 10⁶ mm⁴)의 중앙에 집중하중 P = 24 kN이 작용할 때, 중앙 최대 처짐량 δmax는?",
        "choices": [
          "5 mm",
          "10 mm",
          "15 mm",
          "20 mm"
        ],
        "answer": 3,
        "explain": "단순보 중앙 집중하중 처짐 공식 δmax = PL³ / (48EI). N·mm 단위로 대입: δmax = (24,000 × 4,000³) / (48 × 200,000 × 8×10⁶) = (24,000 × 64×10⁹) / (76.8×10¹²) = 20 mm.",
        "choiceNotes": [
          "오답: 5 mm는 단순보 공식 대신 계수 48을 192처럼 잘못 넣은 값입니다.",
          "오답: 10 mm는 캔틸레버·등분포 계수와 혼동해 절반으로 나눈 오류입니다.",
          "오답: 15 mm는 단위 환산(10³)이나 L³ 계산 실수입니다.",
          "정답: δ = PL³/(48EI) = (24,000×4,000³)/(48×200,000×8×10⁶) = 20 mm입니다."
        ]
      },
      {
        "chapter": "6. 기둥의 좌굴 (오일러 공식)과 부정정 구조물",
        "q": "길이 L인 양단 힌지 기둥 A의 오일러 좌굴하중이 Pcr = 40 kN이다. 같은 재료와 같은 단면을 사용하고 길이만 L/2로 줄인 양단 고정 기둥 B의 오일러 좌굴하중은?",
        "choices": [
          "160 kN",
          "320 kN",
          "480 kN",
          "640 kN"
        ],
        "answer": 3,
        "explain": "Pcr = π²EI / (kl)²이므로 Pcr은 유효좌굴길이 (kl)의 제곱에 반비례한다. 기둥 A의 유효길이 lk,A = 1.0 × L = L, 기둥 B의 유효길이 lk,B = 0.5 × (L/2) = L/4이다. 유효길이가 1/4로 줄어 좌굴하중은 4² = 16배가 되므로 Pcr,B = 16 × 40 = 640 kN이다.",
        "choiceNotes": [
          "오답: 160 kN은 양단 고정 계수(k=0.5)만 적용(4배)하고 길이 L/2 단축(4배)을 빼먹은 값입니다.",
          "오답: 320 kN은 제곱(16배) 대신 8배로 잘못 계산한 값입니다.",
          "오답: 480 kN은 유효길이 비례 지수를 잘못 적용한 값입니다.",
          "정답: lk,A = L, lk,B = 0.5×(L/2) = L/4 → 길이가 1/4이라 좌굴하중은 4² = 16배 = 640 kN입니다."
        ]
      },
      {
        "chapter": "6. 기둥의 좌굴 (오일러 공식)과 부정정 구조물",
        "q": "강절점 B에 세 부재 BA(단면2차모멘트 2I, 길이 4 m, 원단 A 고정), BC(단면2차모멘트 I, 길이 3 m, 원단 C 힌지), BD(단면2차모멘트 I, 길이 4 m, 원단 D 고정)가 연결되어 있다. 모멘트분배법에서 부재 BC의 분배율 DF_BC는?",
        "choices": [
          "0.25",
          "0.33",
          "0.50",
          "0.75"
        ],
        "answer": 0,
        "explain": "수정 강비 K = I/L (원단 고정), K' = 0.75(I/L) (원단 힌지)를 적용한다. K_BA = 2I/4 = 0.50I, K'_BC = 0.75 × (I/3) = 0.25I, K_BD = I/4 = 0.25I. 합계 ΣK = 0.50I + 0.25I + 0.25I = 1.00I이므로 DF_BC = 0.25I / 1.00I = 0.25이다.",
        "choiceNotes": [
          "정답: K_BA = 2I/4 = 0.50I, K'_BC = 0.75×(I/3) = 0.25I, K_BD = I/4 = 0.25I → DF_BC = 0.25/1.00 = 0.25입니다.",
          "오답: 0.33은 원단 힌지 수정계수(0.75)를 안 곱해 K_BC = I/3 = 0.33I로 계산한 오류입니다.",
          "오답: 0.50은 부재 BA의 분배율(0.50/1.00)입니다.",
          "오답: 0.75는 수정계수 자체를 분배율로 착각한 값입니다."
        ]
      }
    ],
    "mindmapTree": [
      {
        "stage": "0단계",
        "title": "기초 베이스 지식 (힘 · 단위 · 삼각비 · 모멘트 팔)",
        "whyFirst": "반력·부재력·응력·처짐을 풀기 전에 반드시 깔아 두어야 할 물리·수학 출발점입니다.",
        "branches": [
          {
            "title": "힘의 3요소와 직교 분해",
            "formula": "Fx = F cos θ,  Fy = F sin θ,  R = √(Fx² + Fy²)",
            "point": "경사진 힘은 수평(x)·수직(y) 성분으로 쪼개고, 특수각(3-4-5 삼각형, 30°·60°)을 외워 둡니다."
          },
          {
            "title": "국제단위(SI) 환산 필수",
            "formula": "1 kN = 10³ N  |  1 MPa = 1 N/mm²  |  1 cm⁴ = 10⁴ mm⁴",
            "point": "응력·처짐 계산에서는 모든 힘을 N, 모든 길이를 mm로 통일해야 자릿수 실수가 0이 됩니다."
          },
          {
            "title": "모멘트의 정의와 부호 규약",
            "formula": "M = P × d  (힘 × 작용선까지의 수직거리)",
            "point": "우력 모멘트는 자유벡터라 보 어디에 옮겨도 모멘트 평형(ΣM) 값은 똑같습니다."
          }
        ]
      },
      {
        "stage": "1단계",
        "title": "정역학 평형과 지점 반력 · 판별식",
        "whyFirst": "외력이 작용할 때 구조물이 움직이지 않게 버티는 힘(반력)과 풀 수 있는 구조인지(정정·부정정) 먼저 확인합니다.",
        "branches": [
          {
            "title": "지점별 반력 개수",
            "formula": "롤러 1 (V)  |  힌지 2 (H, V)  |  고정단 3 (H, V, M)",
            "point": "내부 힌지는 모멘트가 0이라는 추가 조건식(s = 1)을 줍니다."
          },
          {
            "title": "평면 평형방정식 3개",
            "formula": "ΣFx = 0,  ΣFy = 0,  ΣM = 0",
            "point": "미지 반력이 2개인 힌지점을 기준으로 ΣM = 0을 잡으면 한 방에 다른 반력이 나옵니다."
          },
          {
            "title": "정정 · 부정정 · 불안정 판별",
            "formula": "트러스: n = m + r - 2j  |  라멘·보: n = 3m + r - 3j - s",
            "point": "n < 0 불안정, n = 0 정정, n > 0 (n차) 부정정 구조물입니다."
          }
        ]
      },
      {
        "stage": "2단계",
        "title": "단면의 성질 (도심 · 단면2차모멘트 · 단면계수)",
        "whyFirst": "단면이 어떻게 생겼는지가 휨에 버티는 강도와 처짐량을 결정하므로, 보·기둥 공식에 바로 들어갑니다.",
        "branches": [
          {
            "title": "도심과 평행축 정리",
            "formula": "ȳ = Σ(A·y) / ΣA  |  I = I₀ + A·d²",
            "point": "복합 단면은 작은 도형들로 나눈 뒤 도심축으로 평행 이동해 합산합니다."
          },
          {
            "title": "직사각형·중공 단면 핵심 공식",
            "formula": "I = bh³/12,  Z = bh²/6,  Ix(중공) = (BH³ - bh³)/12",
            "point": "높이 h가 세제곱(h³)으로 들어가므로 폭보다 높이를 키우는 것이 휨에 훨씬 유리합니다."
          },
          {
            "title": "단면 회전반경",
            "formula": "r = √(I / A)",
            "point": "5단계 기둥 좌굴의 세장비(λ = lk / r) 계산에 그대로 연결됩니다."
          }
        ]
      },
      {
        "stage": "3단계",
        "title": "정정보의 부재력 (전단력도 SFD · 휨모멘트도 BMD)",
        "whyFirst": "보의 어느 단면에서 가장 크게 휘고 잘리는지 찾아야 안전한 부재 크기를 정할 수 있습니다.",
        "branches": [
          {
            "title": "하중 · 전단력 · 휨모멘트 관계",
            "formula": "dV/dx = -w  |  dM/dx = V",
            "point": "전단력 V = 0이 되는 위치(또는 지점)에서 휨모멘트 M이 최대가 됩니다."
          },
          {
            "title": "단순보 필수 암기 공식",
            "formula": "중앙 P: Mmax = PL/4  |  등분포 w: Mmax = wL²/8  |  삼각: w₀L²/(9√3)",
            "point": "하중이 여러 개면 각각 구해서 더합니다(중첩의 원리)."
          },
          {
            "title": "캔틸레버 · 내민보 위험단면",
            "formula": "캔틸레버 고정단: M = PL + wL²/2",
            "point": "내민보는 M(x) = 0인 변곡점을 기준으로 상·하부 인장 철근 위치가 바뀝니다."
          }
        ]
      },
      {
        "stage": "4단계",
        "title": "정정 트러스 · 라멘 · 3힌지 아치",
        "whyFirst": "선 부재가 모인 뼈대 구조의 축력(인장·압축)과 영부재를 빠르게 찾아냅니다.",
        "branches": [
          {
            "title": "영부재(0-부재) 즉시 판별",
            "formula": "외력 X + 2부재 각도 → 둘 다 0  |  3부재 중 2개 일직선 → 나머지 0",
            "point": "단, 일직선에 직교·경사 외력이 작용하면 나머지 부재는 영부재가 아닙니다."
          },
          {
            "title": "절점법 vs 단면법(리터법)",
            "formula": "미지 부재 ≤ 2개 절점 → 절점법  |  특정 중앙 부재 → 단면법(ΣM = 0)",
            "point": "절점에서 바깥으로 나가는 방향을 (+) 인장으로 잡고 계산하면 (-)가 압축이 됩니다."
          },
          {
            "title": "3힌지 아치 수평반력",
            "formula": "H = M₀ / f  (M₀: 같은 하중 단순보 중앙 모멘트, f: 라이즈)",
            "point": "라이즈(f)가 높아질수록 수평반력(H)이 줄어 아치가 유리해집니다."
          }
        ]
      },
      {
        "stage": "5단계",
        "title": "재료역학 응력 · 변형률과 기둥 좌굴",
        "whyFirst": "부재력(P, V, M)을 단면 성질(A, Z, I)로 나누어 실제 재료가 버티는 응력과 좌굴 한계를 검증합니다.",
        "branches": [
          {
            "title": "축응력 · 훅의 법칙 · 신축량",
            "formula": "σ = P/A = Eε  |  δ = PL / (EA)",
            "point": "직렬 연결된 서로 다른 단면 봉은 각 구간의 신축량(δ₁ + δ₂)을 그대로 더합니다."
          },
          {
            "title": "편심응력 · 휨응력 · 전단응력",
            "formula": "σ = (P/A)(1 ± 6e/h)  |  σb = M/Z  |  τmax = 1.5(V/A)",
            "point": "편심 e > h/6(핵 밖)이면 반대편 단면에 인장응력이 발생합니다."
          },
          {
            "title": "오일러 탄성 좌굴하중",
            "formula": "Pcr = π²EI / (kl)²  (고정-고정 k=0.5, 힌지-힌지 k=1.0, 자유 k=2.0)",
            "point": "좌굴하중은 유효길이(kl)의 제곱에 반비례합니다. 길이가 반이면 4배, k도 반이면 16배!"
          }
        ]
      },
      {
        "stage": "6단계",
        "title": "보의 처짐과 부정정 구조 해석 기초",
        "whyFirst": "부서지지 않더라도 너무 처지면 쓸 수 없고, 실제 건축 골조 대부분은 부정정 구조라 필수 마무리 단원입니다.",
        "branches": [
          {
            "title": "대표 보의 최대 처짐량",
            "formula": "단순 중앙P: PL³/(48EI)  |  단순 등분포: 5wL⁴/(384EI)  |  캔틸레버P: PL³/(3EI)",
            "point": "EI(휨강성)가 클수록 처짐이 작아지고, 지간 L은 3~4제곱으로 크게 영향줍니다."
          },
          {
            "title": "고정단 모멘트 (양단고정보)",
            "formula": "중앙 P: PL/8  |  등분포 w: wL²/12",
            "point": "모멘트분배법과 처짐각법의 출발점(FEM)이 됩니다."
          },
          {
            "title": "모멘트분배법 (강비 · 분배율)",
            "formula": "고정: K = I/L  |  힌지(롤러): K' = 0.75(I/L)  |  DF = K / ΣK",
            "point": "원단이 힌지면 수정 강비 0.75배를 꼭 곱한 뒤 분배율 총합이 1.00인지 검산합니다."
          }
        ]
      }
    ]
  }
};

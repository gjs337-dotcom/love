const SERVICE_DATA = {
  mail: [
    {
      tag: "기본 우편",
      title: "일반·등기 우편",
      desc: "서신, 고지서, 중요 서류를 전국 어디나 안전하게 배달합니다. 등기우편은 접수부터 배달까지 전 과정을 기록·조회할 수 있습니다.",
      meta: "배달 기준: 일반 2~3일 / 등기 익일 원칙"
    },
    {
      tag: "택배·소포",
      title: "우체국 소포 (방문·창구)",
      desc: "가정이나 직장으로 집배원이 직접 방문해 접수하거나 가까운 우체국 창구에서 보낼 수 있는 국민 대표 택배 서비스입니다.",
      meta: "도서·산간 추가 요금 부담 최소화"
    },
    {
      tag: "국제 우편",
      title: "국제특급 (EMS)",
      desc: "전 세계 주요 국가로 서류와 물품을 가장 빠르고 안전하게 발송하는 국제 특급 우편입니다.",
      meta: "주요 도시 평균 3~5일 이내 도착"
    }
  ],
  finance: [
    {
      tag: "국가 보장",
      title: "우체국 예금·적금",
      desc: "우체국예금·보험에 관한 법률에 따라 국가가 원금과 이자를 전액 지급 보장하는 가장 안전한 서민 금융입니다.",
      meta: "예금자 보호 한도 제한 없음 (전액 국가보장)"
    },
    {
      tag: "생활 금융",
      title: "공과금 수납·송금",
      desc: "전기·수도·가스요금, 국세·지방세 납부 및 전국 우체국 간 실시간 계좌이체와 경조금 배달 서비스를 제공합니다.",
      meta: "모바일 앱 '잇다(postbank)' 24시간 지원"
    },
    {
      tag: "결제 편의",
      title: "우체국 체크카드",
      desc: "전통시장, 대중교통, 우체국 쇼핑 등 생활 밀착형 캐시백 혜택을 제공하는 연회비 없는 체크카드입니다.",
      meta: "만 12세 이상 발급 가능"
    }
  ],
  insurance: [
    {
      tag: "건강 보장",
      title: "우체국 암·실손보험",
      desc: "합리적인 보험료로 주요 질병과 입원·통원 의료비를 든든하게 보장하는 국민 맞춤형 공영 보험입니다.",
      meta: "국가가 직접 운영하는 공영 보험"
    },
    {
      tag: "미래 준비",
      title: "연금·저축성 보험",
      desc: "노후 생활 자금과 자녀 교육 자금을 안정적으로 마련할 수 있도록 설계된 장기 저축성 상품입니다.",
      meta: "비과세 혜택 요건 충족 시 세제 지원"
    },
    {
      tag: "가족 안전",
      title: "어린이·상해보험",
      desc: "일상생활 중 발생할 수 있는 각종 재해와 골절, 화상, 스쿨존 사고 등을 폭넓게 보장합니다.",
      meta: "만기 시 생존급여금 지급 상품 운영"
    }
  ],
  life: [
    {
      tag: "통신비 절감",
      title: "우체국 알뜰폰",
      desc: "전국 우체국 창구에서 중소 알뜰폰 사업자의 다양한 요금제를 비교하고 간편하게 가입할 수 있습니다.",
      meta: "기존 번호 그대로 유심(USIM) 교체 가능"
    },
    {
      tag: "전자정부",
      title: "생활 민원·무인민원발급",
      desc: "주민등록등·초본, 가족관계증명서 등 주요 민원 서류 발급 및 내용증명 우편 발송을 지원합니다.",
      meta: "전국 주요 우체국 민원 창구 운영"
    },
    {
      tag: "문화·수집",
      title: "기념우표·우체국쇼핑",
      desc: "대한민국의 역사와 문화를 담은 기념우표 발행 및 전국 산지 직송 특산물을 연결하는 우체국쇼핑을 운영합니다.",
      meta: "지역 농·어민 판로 지원 공익사업"
    }
  ]
};

const TRACKING_SAMPLES = {
  "6012345678901": {
    status: "배달완료",
    detail: "서울종로구 광화문우체국 집배원 배달 완료 (수령인: 본인)",
    time: "오늘 11:24"
  },
  "6098765432109": {
    status: "배송중",
    detail: "동서울물류센터 출발 → 관할 배달우체국 이동 중",
    time: "오늘 08:15"
  },
  "6055512345678": {
    status: "접수완료",
    detail: "부산중앙우체국 창구 접수 완료 (익일 배달 예정)",
    time: "어제 16:40"
  }
};

const OFFICES = [
  {
    region: "서울",
    name: "광화문우체국",
    address: "서울특별시 종로구 종로 6",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
    phone: "02-2000-0114"
  },
  {
    region: "서울",
    name: "서울중앙우체국",
    address: "서울특별시 중구 소공로 70",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
    phone: "02-6450-1114"
  },
  {
    region: "경기",
    name: "수원우체국",
    address: "경기도 수원시 팔달구 경수대로 456",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
    phone: "031-230-1114"
  },
  {
    region: "부산",
    name: "부산우체국",
    address: "부산광역시 중구 중앙대로 63",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
    phone: "051-461-1114"
  },
  {
    region: "대전",
    name: "대전우체국",
    address: "대전광역시 중구 대종로 470",
    hours: "우편 09:00~18:00 / 금융 09:00~16:30",
    phone: "042-251-1114"
  }
];

const FAQS = [
  {
    q: "우체국 우편창구와 금융창구 영업시간이 다른가요?",
    a: "네. 일반 우편창구는 평일 09:00~18:00까지 운영되며, 예금·보험 등 금융창구는 평일 09:00~16:30까지 운영됩니다. (점심시간 교대 근무)"
  },
  {
    q: "우체국 예금은 정말 전액 국가가 보장하나요?",
    a: "네. 「우체국예금·보험에 관한 법률」 제4조에 따라 우체국 예금과 보험은 금액 한도 제한 없이 국가가 원금과 이자를 전액 지급 보장합니다."
  },
  {
    q: "집에서 택배(우체국 소포)를 보낼 수 있나요?",
    a: "인터넷우체국(epost.go.kr) 또는 모바일 앱에서 '방문접수 소포'를 예약하시면 집배원이 지정된 날짜에 방문하여 물품을 수거합니다."
  },
  {
    q: "등기우편을 본인이 직접 받지 못할 때는 어떻게 하나요?",
    a: "부재 시 안내문이 부착되며, 재배달을 요청하거나 안내문에 적힌 보관 우체국에 신분증을 지참해 방문하시면 수령하실 수 있습니다."
  }
];

// 1. 큰글씨 토글
const fontToggleBtn = document.getElementById("fontToggleBtn");
fontToggleBtn.addEventListener("click", () => {
  const isLarge = document.body.classList.toggle("large-font");
  fontToggleBtn.setAttribute("aria-pressed", String(isLarge));
  fontToggleBtn.textContent = isLarge ? "가- 기본글씨" : "가+ 큰글씨";
});

// 2. 빠른 배송조회
const trackingForm = document.getElementById("trackingForm");
const trackingInput = document.getElementById("trackingInput");
const trackingResult = document.getElementById("trackingResult");

function showTracking(num) {
  const clean = num.trim();
  trackingResult.classList.remove("hidden");
  if (!/^\d{13}$/.test(clean)) {
    trackingResult.innerHTML = "<strong>안내:</strong> 등기번호 숫자 13자리를 정확히 입력해 주세요.";
    return;
  }
  const found = TRACKING_SAMPLES[clean];
  if (found) {
    trackingResult.innerHTML = `
      <strong>[${found.status}]</strong> (${found.time})<br />
      ${found.detail}
    `;
  } else {
    trackingResult.innerHTML = `
      <strong>[조회 결과]</strong> 등기번호 <code>${clean}</code><br />
      현재 물류센터에서 정상 이동 중입니다. (예시 번호를 눌러 상세 상태를 확인해 보세요.)
    `;
  }
}

trackingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showTracking(trackingInput.value);
});

document.querySelectorAll(".chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const code = btn.dataset.track;
    trackingInput.value = code;
    showTracking(code);
  });
});

// 3. 주요 업무 탭 렌더링
const serviceCards = document.getElementById("serviceCards");
const tabBtns = document.querySelectorAll(".tab-btn");

function renderServices(category) {
  const items = SERVICE_DATA[category] || [];
  serviceCards.innerHTML = items
    .map(
      (item) => `
      <article class="service-card">
        <span class="service-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="service-meta">${item.meta}</div>
      </article>
    `
    )
    .join("");
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderServices(btn.dataset.tab);
  });
});

renderServices("mail");

// 4. 간편 우편요금 계산기
const mailTypeEl = document.getElementById("mailType");
const weightTierEl = document.getElementById("weightTier");
const destZoneEl = document.getElementById("destZone");
const calcPriceEl = document.getElementById("calcPrice");
const calcEtaEl = document.getElementById("calcEta");

const BASE_RATES = {
  regular: { light: 430, medium: 520, heavy: 640, xlarge: 1000 },
  registered: { light: 2530, medium: 2620, heavy: 2740, xlarge: 3100 },
  parcel: { light: 4000, medium: 4500, heavy: 5500, xlarge: 7000 },
  ems: { light: 22000, medium: 29500, heavy: 41000, xlarge: 65000 }
};

function updateRate() {
  const type = mailTypeEl.value;
  const weight = weightTierEl.value;
  const zone = destZoneEl.value;

  let price = BASE_RATES[type][weight];
  let eta = "접수 후 2~3영업일";

  if (type === "registered") eta = "접수 후 익일 배달 원칙";
  if (type === "parcel") eta = "접수 후 익일 배달 (제주·도서 2~3일)";
  if (type === "ems") eta = "발송 후 평균 3~5일 (통관 제외)";

  if (zone === "jeju" && type !== "ems") {
    price += type === "parcel" ? 2500 : 0;
  } else if (zone === "asia") {
    price = type === "ems" ? price : BASE_RATES.ems[weight];
    eta = "아시아 주요국 평균 2~4일";
  } else if (zone === "global") {
    price = Math.round((type === "ems" ? price : BASE_RATES.ems[weight]) * 1.35);
    eta = "미주·유럽 평균 4~6일";
  }

  calcPriceEl.textContent = `${price.toLocaleString("ko-KR")}원`;
  calcEtaEl.textContent = `예상 배달: ${eta}`;
}

[mailTypeEl, weightTierEl, destZoneEl].forEach((el) => {
  el.addEventListener("change", updateRate);
});
updateRate();

// 5. 가까운 우체국 찾기
const officeListEl = document.getElementById("officeList");
const officeSearchEl = document.getElementById("officeSearch");
const regionPills = document.querySelectorAll(".pill");
let currentRegion = "전체";

function renderOffices() {
  const keyword = officeSearchEl.value.trim();
  const filtered = OFFICES.filter((o) => {
    const matchRegion = currentRegion === "전체" || o.region === currentRegion;
    const matchKeyword =
      !keyword || o.name.includes(keyword) || o.address.includes(keyword);
    return matchRegion && matchKeyword;
  });

  if (filtered.length === 0) {
    officeListEl.innerHTML = "<p>검색 조건에 맞는 우체국이 없습니다.</p>";
    return;
  }

  officeListEl.innerHTML = filtered
    .map(
      (o) => `
      <article class="office-card">
        <h3>${o.name}</h3>
        <p><strong>주소:</strong> ${o.address}</p>
        <p><strong>운영시간:</strong> ${o.hours}</p>
        <p><strong>전화:</strong> ${o.phone}</p>
      </article>
    `
    )
    .join("");
}

regionPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    regionPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentRegion = pill.dataset.region;
    renderOffices();
  });
});

officeSearchEl.addEventListener("input", renderOffices);
renderOffices();

// 6. FAQ 아코디언
const faqListEl = document.getElementById("faqList");
faqListEl.innerHTML = FAQS.map(
  (item, idx) => `
  <div class="faq-item ${idx === 0 ? "open" : ""}">
    <button type="button" class="faq-q" aria-expanded="${idx === 0}">
      <span>${item.q}</span>
      <span>${idx === 0 ? "−" : "+"}</span>
    </button>
    <div class="faq-a">${item.a}</div>
  </div>
`
).join("");

faqListEl.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.lastElementChild.textContent = isOpen ? "−" : "+";
  });
});

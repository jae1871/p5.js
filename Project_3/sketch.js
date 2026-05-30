let hairUp = false;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(224, 255, 255);
  noStroke();

  // 어깨
  fill(25, 25, 112);
  arc(250, 310, 200, 140, PI, TWO_PI);
  arc(350, 310, 200, 140, PI, TWO_PI); 

  // 몸통
  fill(25, 25, 112);
  rect(150, 310, 300, 90);

  // 셔츠 안쪽
  fill(240);
  arc(300, 240, 100, 80, 0, PI);

  // 목
  fill(235, 210, 190);
  rect(280, 210, 40, 60);

  // 얼굴
  fill(235, 210, 190);
  ellipse(300, 140, 180, 190);

  // 머리카락 위로 올리기
  fill(30);
  if (hairUp) {
    arc(300, 60, 180, 120, PI, TWO_PI);
  } else {
    arc(300, 110, 180, 140, PI, TWO_PI);
  }
  
  // 귀
  fill(235, 210, 190);
  ellipse(220, 150, 25, 40);
  ellipse(380, 150, 25, 40);
  
  
  // 눈(흰자)
  fill(255);
  ellipse(260, 145, 40, 28);
  ellipse(340, 145, 40, 28);

  // 눈동자 위치 계산
  let maxOffset = 10;

  // 왼쪽 눈 중심
  let lx = 260;
  let ly = 145;

  let angleL = atan2(mouseY - ly, mouseX - lx);
  let pupilLX = lx + cos(angleL) * maxOffset;
  let pupilLY = ly + sin(angleL) * maxOffset;

  // 오른쪽 눈 중심
  let rx = 340;
  let ry = 145;

  let angleR = atan2(mouseY - ry, mouseX - rx);
  let pupilRX = rx + cos(angleR) * maxOffset;
  let pupilRY = ry + sin(angleR) * maxOffset;

  // 눈동자(검은자)
  fill(0);
  ellipse(pupilLX, pupilLY, 14, 14);
  ellipse(pupilRX, pupilRY, 14, 14);
  
  // 안경테
  noFill();
  stroke(0);
  strokeWeight(2);
  ellipse(260, 145, 55, 45);
  ellipse(340, 145, 55, 45);

  // 안경 브릿지
  line(288, 145, 312, 145);

  // 안경 다리
  line(232, 140, 215, 135);
  line(368, 140, 385, 135);

  // 눈썹
  strokeWeight(3);
  line(235, 120, 285, 120);
  line(315, 120, 365, 120);

  // 코
  strokeWeight(2);
  line(300, 155, 300, 180);
  arc(300, 180, 18, 10, 0, PI);
  
  // 입모양 바꾸기
  noFill();
  if (hairUp) {
    arc(300, 215, 50, 25, PI, TWO_PI);
  } else {
    arc(300, 195, 50, 25, 0, PI); 
  }
}

function keyPressed() {
  if (key === 'w' || key === 'W') {
    hairUp = !hairUp;
  }
  
  if (key === ' ') {
    saveGif('과제3_움직이는 캐리커처_20211344_오재원', 10);
  }
}

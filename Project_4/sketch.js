function setup() {
  createCanvas(600, 400);
  colorMode(RGB);
}

function draw() {
  background(175, 238, 238);
  let t = millis() * 0.001;

  // 1. 땅 색상 변화
  
  let grassColor1 = color(154, 205, 50);
  let grassColor2 = color(100, 180, 80);
  let grassColor = lerpColor(grassColor1, grassColor2, (sin(t) + 1) / 2);

  noStroke();
  fill(grassColor);
  rect(0, 300, 600, 100);

  // 2. 해 애니메이션
  // - 위치 변화
  // - 크기 변화
  // - 색상 변화
  
  let sunX = 500 + sin(t * 1.2) * 40;
  let sunY = 75 + cos(t * 1.2) * 20;
  let sunSize = 75 + sin(t * 2) * 10;

  let sunColor1 = color(255, 69, 0);
  let sunColor2 = color(255, 200, 0);
  let sunColor = lerpColor(sunColor1, sunColor2, (sin(t * 2) + 1) / 2);

  fill(sunColor);
  ellipse(sunX, sunY, sunSize, sunSize);

  // 해 주위 점들도 함께 움직이도록 설정
  
  for (let i = 0; i < 8; i++) {
    let angle = TWO_PI / 8 * i + t;
    let dotX = sunX + cos(angle) * (sunSize * 0.7);
    let dotY = sunY + sin(angle) * (sunSize * 0.7);
    let dotSize = 12 + sin(t * 3 + i) * 3;

    fill(255, 69, 0);
    ellipse(dotX, dotY, dotSize, dotSize);
  }

  // 3. 구름 애니메이션
  // - 좌우 이동
  // - 살짝 위아래 이동
  // - 크기 변화
  
  let cloudX = 200 + sin(t * 0.8) * 60;
  let cloudY = 80 + cos(t * 1.1) * 8;
  let cloudScale = 1 + sin(t * 1.5) * 0.08;

  fill(255, 255, 255);
  ellipse(cloudX - 80 * cloudScale, cloudY, 120 * cloudScale, 90 * cloudScale);
  ellipse(cloudX, cloudY, 120 * cloudScale, 120 * cloudScale);
  ellipse(cloudX + 80 * cloudScale, cloudY, 120 * cloudScale, 90 * cloudScale);

  // 4. 나무 기둥
  
  fill(139, 69, 19);
  quad(60, 350, 120, 350, 110, 150, 70, 150);
  quad(260, 350, 320, 350, 310, 150, 270, 150);

  // 5. 나무 잎 색상 변화 + 살짝 흔들림
  
  let treeColor1 = color(0, 100, 0);
  let treeColor2 = color(34, 139, 34);
  let treeColor = lerpColor(treeColor1, treeColor2, (sin(t * 1.5) + 1) / 2);

  fill(treeColor);

  // 첫 번째 나무
  
  triangle(30, 250, 150, 250, 90, 90 + sin(t * 2) * 5);
  triangle(30, 200, 150, 200, 90, 60 + sin(t * 2) * 5);

  // 두 번째 나무
  
  triangle(230, 250, 350, 250, 290, 90 + sin(t * 2 + 1) * 5);
  triangle(230, 200, 350, 200, 290, 60 + sin(t * 2 + 1) * 5);

  // 6. 사과 애니메이션
  // - 색상 변화
  // - 크기 변화
  // - 살짝 흔들림
  
  let appleColor1 = color(139, 0, 0);
  let appleColor2 = color(255, 0, 0);
  let appleColor = lerpColor(appleColor1, appleColor2, (sin(frameCount * 0.08) + 1) / 2);

  let appleSize = 25 + sin(t * 3) * 4;

  fill(appleColor);
  ellipse(105, 150 + sin(t * 2) * 3, appleSize, appleSize);
  ellipse(75, 200 + cos(t * 2) * 3, appleSize, appleSize);
  ellipse(305, 150 + sin(t * 2 + 1) * 3, appleSize, appleSize);
  ellipse(275, 200 + cos(t * 2 + 1) * 3, appleSize, appleSize);
}

function keyPressed() {
  if (key === ' ') {
    saveGif('과제4_추상화에 시간에 따른 움직임 넣기_20211344_오재원', 10);
  }
}
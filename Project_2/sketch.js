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

  // 머리카락
  fill(30);
  arc(300, 110, 180, 140, PI, TWO_PI);

  // 귀
  fill(235, 210, 190);
  ellipse(220, 150, 25, 40);
  ellipse(380, 150, 25, 40);

  // 눈
  fill(255);
  ellipse(260, 145, 40, 28);
  ellipse(340, 145, 40, 28);

  fill(0);
  ellipse(260, 150, 14, 14);
  ellipse(340, 150, 14, 14);
  
  // 하이라이트
  fill(255);
  ellipse(255, 142, 5, 5);
  ellipse(335, 142, 5, 5);
  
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

  // 입
  noFill();
  arc(300, 195, 50, 25, 0, PI);
}
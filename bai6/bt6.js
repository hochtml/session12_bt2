let a = Number(prompt("Nhập a từ bàn phím: "));
let b = Number(prompt("Nhập b từ bàn phím: "));
let x = -b / a;
if (a === 0 && b === 0) {
  console.log("Phuong trình vô số nghiệm.");
} else if (a === 0 && b !== 0) {
  console.log("Phuong trình vô nghiệm.");
} else {
  console.log("Phương trình 1 nghiệm duy nhất x = " + x);
}

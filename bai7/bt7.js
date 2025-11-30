let a = Number(prompt("Nhập a từ ban phím : "));
let b = Number(prompt("Nhập b từ ban phím : "));
let c = Number(prompt("Nhập c từ ban phím : "));
let delta = Math.pow(b, 2) - 4 * a * c;
if (a === 0) {
  console.log("a phải = 0 vì đây là phương trình bậc 2.");
} else {
  if (delta < 0) {
    console.log("Phương trình vô nghiệm.");
  } else if (delta === 0) {
    let x = -b / (2 * a);
    console.log("Phương trình có 1 nghiệm kép x = " + x);
  } else {
    let x1 = (-b + Math.sqrt(delta)) / (2 * a);
    let x2 = (-b - Math.sqrt(delta)) / (2 * a);
    console.log("Phương trình có 2 nghiệm.");
    console.log("x1 = " + x1);
    console.log("x2 = " + x2);
  }
}

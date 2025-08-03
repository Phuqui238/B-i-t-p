function phuongTrinhBac1(d, e) {
  if (d === 0) {
    if (e === 0) {
      return "Phuong trinh vo so nghiem";
    } else {
      return "Phuong trinh vo nghiem";
    }
  } else {
    let x = -e / d;
    return `Phuong trinh co nghiem x = ${x}`;
  }
}
let d = parseInt(prompt("Nhập d:"));
let e = parseInt(prompt("Nhập e:"));
console.log (phuongTrinhBac1(d, e));


function phuongTrinhBacHai(a, b, c) {
  if (a === 0) {
    if (b === 0) {
      if (c === 0) {
        return `Phương trình vô số nghiệm`;
      } else {
        return `Phương trình vô nghiệm`;
      }
    } else {
      let x = -c / b;
      return `Phương trình có nghiệm x = ${x}`;
    }
  }

  let delta = b * b - 4 * a * c;
  if (delta < 0) {
    return `Phương trình vô nghiệm`;
  } else if (delta === 0) {
    let x = -b / (2 * a);
    return `Phương trình có nghiệm kép`;
  } else if (delta > 0) {
    let x1 = (-b + Math.sqrt(delta)) / 2 * a;
    let x2 = (-b - Math.sqrt(delta)) / 2 * a;
    return `Phương trình có hai nghiệm phân biệt: x1 = ${x1} và x2 = ${x2}`;
  }
}

let a = parseInt(prompt("Nhập a"));
let b = parseInt(prompt("Nhập b"));
let c = parseInt(prompt("Nhập c"));

console.log(phuongTrinhBacHai(a, b, c));


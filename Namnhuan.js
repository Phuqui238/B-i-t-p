function namNhuan(year){
    if (year % 100 === 0 ){
       if (year % 400 === 0) {
          return `${year} là năm nhuận`;
       }else {
            return `${year} không phải là năm nhuận`;
       }
    } if (year % 4 === 0) {
       return `${year} là năm nhuận`;
    }   else {
       return `${year} không phải là năm nhuận`;
    }
}

function thangTrongNam(month) {
    if (month < 1 || month > 12) {
        return "Tháng không hợp lệ";
    }
    if (month === 2) {
        if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
            return `${year} có tháng 2 là 29 ngày`;
        } else {
            return `${year} có tháng 2 là 28 ngày`;
        }
    } else if ([4, 6, 9, 11].includes(month)) {
        return `${year} có tháng ${month} là 30 ngày`;
    } else {
        return `${year} có tháng ${month} là 31 ngày`;
    }
}



let year = parseInt(prompt("Nhập năm:"));
console.log(namNhuan(year));
let month = parseInt(prompt("Nhập tháng:"));
console.log(thangTrongNam(month));

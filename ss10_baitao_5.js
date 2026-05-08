let usd = Number(prompt("Nhập số tiền USD: "));
let Rate = 25000;
let vnd = usd * Rate;

alert(usd + " Đổi ra là : " + vnd.toLocaleString() + " VND");
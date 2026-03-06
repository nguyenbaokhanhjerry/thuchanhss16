let danhSachCongViec = ["Thể thao", "Nghe nhạc", "Chơi game"];

let oNhapCongViec = document.getElementById("taskInput");
let danhSach = document.getElementById("taskList");
let nutThem = document.querySelector("button");

function hienThiDanhSach() {
  danhSach.innerHTML = "";

  for (let i = 0; i < danhSachCongViec.length; i++) {
    let theLi = document.createElement("li");
    theLi.innerText = danhSachCongViec[i];
    danhSach.appendChild(theLi);
  }
}

nutThem.onclick = function () {
  let tenCongViec = oNhapCongViec.value.trim();

  if (tenCongViec === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }

  danhSachCongViec.push(tenCongViec);

  hienThiDanhSach();

  oNhapCongViec.value = "";
};

hienThiDanhSach();

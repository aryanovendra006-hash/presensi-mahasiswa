// NAVIGASI
function showPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

// JAM REALTIME
function updateWaktu() {
  const now = new Date();

  document.getElementById("tanggal").textContent = now.toLocaleDateString(
    "id-ID",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  document.getElementById("jam").textContent = now.toLocaleTimeString("id-ID");
}

setInterval(updateWaktu, 1000);
updateWaktu();

// VALIDASI NIM
const nim = document.getElementById("nim");
const error = document.getElementById("errorNim");

nim.addEventListener("input", function () {
  this.value = this.value.replace(/[^0-9]/g, "").slice(0, 11);

  if (this.value.length < 11) {
    error.textContent = "NIM harus 11 angka!";
  } else {
    error.textContent = "";
  }
});

// ALASAN MUNCUL SAAT IZIN
const status = document.getElementById("status");
const alasan = document.getElementById("alasan");

status.addEventListener("change", function () {
  if (this.value === "Izin") {
    alasan.classList.remove("hidden");
  } else {
    alasan.classList.add("hidden");
    alasan.value = "";
  }
});

// SUBMIT FORM
document.getElementById("formAbsen").addEventListener("submit", function (e) {
  e.preventDefault();

  if (nim.value.length !== 11) {
    error.textContent = "NIM wajib 11 digit!";
    return;
  }

  const nama = document.getElementById("nama").value;
  const jurusan = document.getElementById("jurusan").value;
  const statusVal = document.getElementById("status").value;
  const alasanVal = alasan.value;

  if (statusVal === "Izin" && alasanVal.trim() === "") {
    alert("Alasan wajib diisi!");
    return;
  }

  const row = `
    <tr>
      <td>${nama}</td>
      <td>${jurusan}</td>
      <td>${statusVal}</td>
      <td>${statusVal === "Izin" ? alasanVal : "-"}</td>
    </tr>
  `;

  document.getElementById("tabelData").innerHTML += row;

  this.reset();
  alasan.classList.add("hidden");
});

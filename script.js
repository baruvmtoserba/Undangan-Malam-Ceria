    async function loadData() {
      // ambil parameter ID dari URL (?id=001)
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");

      if (!id) {
        document.getElementById("nama").textContent = "Tamu Undangan";
        return;
      }

      // URL API Google Apps Script
      const url = `https://script.google.com/macros/s/AKfycbx12345/exec?id=${id}`;
      const res = await fetch(url);
      const data = await res.json();

      document.getElementById("nama").textContent = data.nama;
      document.getElementById("qr").src = data.qr;
      document.getElementById("status").textContent = "Status: " + (data.status || "Belum hadir");
    }

    loadData();
function BuatPemain(nama, energiAwal, idEnergi, idSenjata) {
  return {
    nama,
    energi: energiAwal,
    idEnergi,
    idSenjata,

    updateEnergi() {
      document.getElementById(this.idEnergi).textContent = this.energi;
    },

    ambilSenjata() {
      return document.getElementById(this.idSenjata).value;
    },

    hitungDamage() {
      const senjata = this.ambilSenjata();
      switch (senjata) {
        case "Pisau": return 2;
        case "Pedang": return 4;
        case "Panah": return 6;
        case "Bom": return 8;
        default: return 0;
      }
    },

    makan() {
      this.energi += 3;
      if (this.energi > 20) this.energi = 20;
      this.updateEnergi();
      document.getElementById("hasil").textContent =
        `${this.nama} makan dan memulihkan energi! Energi sekarang: ${this.energi}`;
    },

    serang(lawan) {
      const dmg = this.hitungDamage();
      lawan.energi -= dmg;
      if (lawan.energi < 0) lawan.energi = 0;
      lawan.updateEnergi();

      document.getElementById("hasil").textContent =
        `⚔️ ${this.nama} menyerang ${lawan.nama} dengan ${this.ambilSenjata()} (+${dmg})! Energi ${lawan.nama}: ${lawan.energi}`;

      if (lawan.energi === 0) {
        document.getElementById("hasil").textContent =
          `🏆 ${this.nama} menang! ${lawan.nama} kalah!`;
      }
    }
  };
}

const pemain1 = BuatPemain("Andy", 10, "energi1", "senjata1");
const pemain2 = BuatPemain("Donny", 10, "energi2", "senjata2");

function resetGame() {
  pemain1.energi = 10;
  pemain2.energi = 10;
  pemain1.updateEnergi();
  pemain2.updateEnergi();
  document.getElementById("hasil").textContent = "💬 Pertarungan dimulai kembali!";
}

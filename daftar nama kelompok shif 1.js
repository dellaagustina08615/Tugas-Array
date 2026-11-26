let nama = [
    "ANISA ISTIQOMA",
    "ALYANI ROFIYAH",
    "ASHLEY AURELLIA NOMI PUTRI",
    "BUNGA SASI KIRANA",
    "BUNIA ASYIROTUL KARIMAH",
    "DELLA AGUSTINA WIDIYANI",
    "DEWI AFIFATU ZUHRO",
    "DINI FEBTIA MURNI",
    "DIANDRA KAYLA ARAMITA",
    "IHZAN GUNAWAN",
    "LUCKY ADI IRAWAN",
    "M. ZAINUL HAQI"
];

console.log("DAFTAR NAMA ANGGOTA");

nama.forEach((anggota, index) => {
    console.log((index + 1) + ". " + anggota);
});

let jumlah = nama.length;
console.log("Jumlah Anggota: " + jumlah + " Orang");
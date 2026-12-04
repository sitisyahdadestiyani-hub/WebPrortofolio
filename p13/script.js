// let nama = "udin"
// let usia = 25; //number
// let tinggiBadan = 166.5; //float
// let beratBadan; //undifine
// let pacar = 4; //null

// beratBadan = 55;

// //if else
// //if (pacar == null){
//   //  pacar = "jomblo!!";

// //}else{
//    // pacar = "sudah punya pacar";
// //}

// //switch case
// switch(pacar){
//     case 1 : 
//     pacar ="sudah punya pacar";
//     break;
//     case 2 :
//     pacar ="sudah punya pacar dua";
//     break;
//     case 3 :
//     pacar ="sudah punya pacar banyak";
//     break;
//     default:
//     pacar ="jomblo";
//     break;

// }

// //alert(`Hallo nama saya ${nama} umur saya ${usia} tahun, dengan tinggi badan saya ${tinggiBadan} berat badan saya ${beratBadan} dan untuk saat ini status saya ${pacar}`);

// console.log(`Hallo nama saya ${nama} umur saya ${usia} tahun, dengan tinggi badan saya ${tinggiBadan} berat badan saya ${beratBadan} dan untuk saat ini status saya ${pacar}`);

// let saldoAwal = 1200000;
// let saldoTambahan = 200000;
// let cicilan = 700000;
// let saldoAkhir = saldoAwal + saldoTambahan - cicilan;

// console.log(`keuangan saya saat ini saldo sebesar Rp. ${saldoAwal}, dengan tambahan saldo Rp. ${saldoTambahan}, akan tetapi saya mempunyai hutang paylatter sebesar Rp.${cicilan} jadi uang saay saat ini ada sebesar Rp.${saldoAkhir}`);

// //array
// let namaMhs = ["joko","udin","nela"];
// namaMhs.push("susi","nian","puki"); //add data
// //namaMhs.shift() //hapus data awal
// //namaMhs.pop(); //hapus data akhir
// console.log(namaMhs);

// let mhs =[];
// mhs[0] ="joko";
// mhs[1] ="udin";
// mhs[2] ="nela";
// console.log(mhs.length);

// //for
// for (i=0; i<=10; i++){
//     console.log("hey cok!!");
// }

// for (let i =0; i<namaMhs.length ; i++){
//     console.log(namaMhs[i]);
// }

function hitungNilai(){
    // mengambil data dari input
    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById ("nilai").value);

    let hasil ="";
    //validasi input
    if (nama === "" || document.getElementById ("nilai").value ===""){
        hasil = "nama dan nilai tidak boleh kosong!";
    }

    //validasi rebtang input nilai
    else if (nilai < 0 || nilai >100){
        hasil= "nilai harus antara 1 sampai 100";
    }

    //menentulkan nilai 
    else if (nilai >= 75) {
        hasil = nama = "dinyatakan lulus";
    } else{
        hasil = nama = "dinyatakan tidak lulus";
    }

    //menampilkan le halaan web
    document.getElementById ("hasil").innerHTML = hasil;


}
// Question generation by card question ID.
window.MathraCardQuestions = {
    buatSoalAktivasi(card) {
        let soalTeks = "";
        let jawabanKunci = 0;
        const drawVektor3D = (x, y, z) => `<span style="display:inline-block; vertical-align:middle; text-align:center; padding: 2px 8px; margin: 0 4px; border-left: 2px solid #d4af37; border-right: 2px solid #d4af37; border-radius: 8px; font-weight:bold; line-height:1.25;"><div style="border-bottom:1px dashed rgba(212,175,55,0.3); padding-bottom:2px; margin-bottom:2px;">${x}</div><div style="border-bottom:1px dashed rgba(212,175,55,0.3); padding-bottom:2px; margin-bottom:2px;">${y}</div><div>${z}</div></span>`;

                    if (card.soalId === "B01") {
                        const pythagoreanTriples = [
                            {a: 3, c: 5},
                            {a: 5, c: 13},
                            {a: 8, c: 17}
                        ];
                        
                        let randomIndex = Math.floor(Math.random() * pythagoreanTriples.length);
                        let a = pythagoreanTriples[randomIndex].a;
                        let c = pythagoreanTriples[randomIndex].c;
                        let kelipatan = Math.floor(Math.random() * 3) + 1;
                        let pengali = c * kelipatan;
                        let pengurangan = Math.floor(Math.random() * 2) + 1;

                        soalTeks = `Diketahui segitiga siku-siku dengan panjang sisi tegak a = ${a} dan sisi miring c = ${c}.\n\nTentukan nilai dari: ${pengali} × sin θ - ${pengurangan}\n(asumsikan sudut θ berada di hadapan sisi a)`;
                        jawabanKunci = (kelipatan * a) - pengurangan;

                    } else if (card.soalId === "B02") {
                        let sudutKelilingAcak = Math.floor(Math.random() * 7 + 3) * 5;
                        soalTeks = `Tentukan besar Sudut Pusat AOB dari sudut keliling ACB = ${sudutKelilingAcak}° `;
                        jawabanKunci = 2 * sudutKelilingAcak;

                    } else if (card.soalId === "B03") {
                        let pengali = Math.floor(Math.random() * 2) + 1;
                        let r = pengali * 7;
                        
                        soalTeks = `Hitung luas tembereng jika diketahui jari-jari lingkaran adalah r = <b>${r} cm</b> dan juring sebesar 1/4 lingkaran serta ada segitiga siku-siku di dalamnya.<br>
                        <i>(Gunakan π = 22/7)</i>`;
                        
                        // Luas Juring = 1/4 * 22/7 * r * r
                        let luasJuring = (1/4) * (22/7) * r * r;
                        // Luas Segitiga = 1/2 * alas * tinggi = 1/2 * r * r
                        let luasSegitiga = (1/2) * r * r;
                        
                        // Kunci Jawaban
                        jawabanKunci = luasJuring - luasSegitiga;
        
                    } else if (card.soalId === "B04") {
                        const pasanganBC = [
                            {b: 3, c: 5},
                            {b: 4, c: 5}
                        ];
                        let acak = Math.floor(Math.random() * pasanganBC.length);
                        let b = pasanganBC[acak].b;
                        let c = pasanganBC[acak].c;
                        soalTeks = `Tentukan nilai 5 · cos θ − 2 dari segitiga (sisi samping b = ${b}, sisi miring c = ${c}).`;
                        jawabanKunci = (5 * (b / c)) - 2;

                    } else if (card.soalId === "B05") {
                        const pilihanB = [2, 5, 10];
                        let b = pilihanB[Math.floor(Math.random() * pilihanB.length)];
                        let a = Math.floor(Math.random() * 10) + 1;
                        soalTeks = `Hitung nilai 10 · tan θ dari segitiga dengan sisi depan a = ${a} dan sisi samping b = ${b}.`;
                        jawabanKunci = 10 * (a / b);

                    } else if (card.soalId === "B06") {
                        const pecahanSin = ["3/5", "4/5", "5/13", "12/13"];
                        let sinAcak = pecahanSin[Math.floor(Math.random() * pecahanSin.length)];
                        let pengali = (Math.floor(Math.random() * 3) + 1) * 10;
                        soalTeks = `Tentukan nilai dari ${pengali} · (sin² θ + cos² θ) berdasarkan segitiga (sin θ = ${sinAcak}).`;
                        jawabanKunci = pengali;

                    } else if (card.soalId === "B07") {
                        const kombinasiJuring = [
                            { r: 14, p: 45 },
                            { r: 14, p: 90 }
                        ];
                        let pilihan = kombinasiJuring[Math.floor(Math.random() * kombinasiJuring.length)];
                        soalTeks = `Hitung luas juring jika diketahui jari-jari lingkaran adalah r = ${pilihan.r} dan juring sebesar ${pilihan.p}°.\n(Gunakan π = 22/7)`;
                        jawabanKunci = (pilihan.p / 360) * (22 / 7) * pilihan.r * pilihan.r;

                    } else if (card.soalId === "B08") {
                        const tripelGSPD = [
                            { d: 5, a: 3, gspd: 4 },
                            { d: 13, a: 5, gspd: 12 },
                            { d: 17, a: 8, gspd: 15 }
                        ];
                        let pilihan = tripelGSPD[Math.floor(Math.random() * tripelGSPD.length)];
                        let r_kecil = Math.floor(Math.random() * Math.floor(pilihan.a / 2)) + 1; 
                        let R_besar = pilihan.a - r_kecil;
                        soalTeks = `Tentukan panjang Garis Singgung Persekutuan Dalam (GSPD) pada gambar (gunakan jarak pusat d = ${pilihan.d} cm, R = ${R_besar} cm, dan r = ${r_kecil} cm).`;
                        jawabanKunci = pilihan.gspd;
        
                    } else if (card.soalId === "B09") {
                        const tripelVektor = [
                            {x: 3, y: 4, z: 5},
                            {x: 5, y: 12, z: 13}
                        ];
                        let base = tripelVektor[Math.floor(Math.random() * tripelVektor.length)];
                        let k = Math.floor(Math.random() * 2) + 1;
                        let X = base.x * k;
                        let Y = base.y * k;
                        let u1 = Math.floor(Math.random() * (X - 2)) + 1;
                        let v1 = X - u1;
                        let u2 = Math.floor(Math.random() * (Y - 2)) + 1;
                        let v2 = Y - u2;
                        const drawVektor = (a, b) => `<span style="display:inline-block; vertical-align:middle; text-align:center; padding: 2px 6px; margin: 0 4px; border-left: 2px solid #d4af37; border-right: 2px solid #d4af37; border-radius: 8px; font-weight:bold; line-height:1.25;"><div style="border-bottom:1px dashed rgba(212,175,55,0.3); padding-bottom:3px; margin-bottom:2px;">${a}</div><div>${b}</div></span>`;
                        soalTeks = `Tentukan panjang dari vektor resultan |<b>u</b> + <b>v</b>|.<br><br>Jika diketahui:<br><b>u</b> = ${drawVektor(u1, u2)} dan <b>v</b> = ${drawVektor(v1, v2)}`;
                        jawabanKunci = base.z * k;

                    } else if (card.soalId === "B10") {
                        let u1 = Math.floor(Math.random() * 5) + 1;
                        let u2 = Math.floor(Math.random() * 5) + 1;
                        let v1 = Math.floor(Math.random() * 5) + 1;
                        let v2 = Math.floor(Math.random() * 5) + 1;
                        const drawVektor = (a, b) => `<span style="display:inline-block; vertical-align:middle; text-align:center; padding: 2px 6px; margin: 0 4px; border-left: 2px solid #d4af37; border-right: 2px solid #d4af37; border-radius: 8px; font-weight:bold; line-height:1.25;"><div style="border-bottom:1px dashed rgba(212,175,55,0.3); padding-bottom:3px; margin-bottom:2px;">${a}</div><div>${b}</div></span>`;
                        soalTeks = `Tentukan hasil perkalian skalar (dot product) <b>u</b> · <b>v</b> dari dua vektor berikut:<br><br><b>u</b> = ${drawVektor(u1, u2)} dan <b>v</b> = ${drawVektor(v1, v2)}`;
                        jawabanKunci = (u1 * v1) + (u2 * v2);

                    } else if (card.soalId === "B11") {
                        let a = Math.floor(Math.random() * 5) + 1;
                        let b = Math.floor(Math.random() * 5) + 1;
                        let r = Math.floor(Math.random() * 9) + 2;
                        let rKuadrat = r * r;
                        soalTeks = `Tentukan panjang jari-jari r dari persamaan lingkaran ((x − ${a})² + (y + ${b})² = ${rKuadrat}).`;
                        jawabanKunci = r;

                    } else if (card.soalId === "B12") {
                        let xA = (Math.floor(Math.random() * 5) + 1) * 2;
                        let xB = (Math.floor(Math.random() * 5) + 6) * 2;
                        let yA = Math.floor(Math.random() * 10) + 1;
                        let yB = Math.floor(Math.random() * 10) + 1;
                        let bonus = (Math.floor(Math.random() * 3) + 1) * 2;
                        soalTeks = `Tentukan nilai xM + ${bonus}, di mana xM adalah koordinat absis dari titik tengah segmen AB pada gambar (A(${xA}, ${yA}) dan B(${xB}, ${yB})).`;
                        jawabanKunci = ((xA + xB) / 2) + bonus;

                    } else if (card.soalId === "B13") {
                        const tripelGSPL = [
                            { d: 5, selisih: 3, gspl: 4 },
                            { d: 13, selisih: 5, gspl: 12 },
                            { d: 17, selisih: 8, gspl: 15 }
                        ];
                        let pilihan = tripelGSPL[Math.floor(Math.random() * tripelGSPL.length)];
                        let r_kecil = Math.floor(Math.random() * 5) + 1;
                        let R_besar = r_kecil + pilihan.selisih;
                        soalTeks = `Tentukan panjang Garis Singgung Persekutuan Luar (GSPL) pada gambar (gunakan jarak pusat d = ${pilihan.d} cm, R = ${R_besar} cm, dan r = ${r_kecil} cm).`;
                        jawabanKunci = pilihan.gspl;

                    } else if (card.soalId === "B14") {
                        const tripelGS = [
                            { x: 3, y: 4, r: 5 }
                        ];
                        let base = tripelGS[Math.floor(Math.random() * tripelGS.length)];
                        let x1 = base.x;
                        let y1 = base.y;
                        let rKuadrat = base.r * base.r;
                        let A_gs = x1;
                        let B_gs = y1;
                        let C_gs = rKuadrat;
                        let bonus = Math.floor(Math.random() * 5) + 1;
                        soalTeks = `Tentukan nilai C + ${bonus}, di mana C adalah konstanta dari bentuk sederhana garis singgung ${A_gs}x + ${B_gs}y = C pada gambar (x² + y² = ${rKuadrat} di titik (${x1}, ${y1})).`;
                        jawabanKunci = C_gs + bonus;

                    } else if (card.soalId === "B15") {
                        let a = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? 1 : -1);
                        let b = (Math.floor(Math.random() * 5) + 1) * (Math.random() < 0.5 ? 1 : -1);
                        let r = Math.floor(Math.random() * 9) + 2;
                        let A = -2 * a;
                        let B = -2 * b;
                        let C = (a * a) + (b * b) - (r * r);
                        let teksA = A >= 0 ? `+ ${A}` : `- ${Math.abs(A)}`;
                        let teksB = B >= 0 ? `+ ${B}` : `- ${Math.abs(B)}`;
                        let teksC = C >= 0 ? `+ ${C}` : `- ${Math.abs(C)}`;
                        soalTeks = `Tentukan panjang jari-jari r dari persamaan lingkaran umum pada gambar (x² + y² ${teksA}x ${teksB}y ${teksC} = 0).`;
                        jawabanKunci = r;

                    } else if (card.soalId === "B16") {
                        const tripel3D = [
                            { x: 0, y: 4, z: 3, r: 5 },
                            { x: 1, y: 2, z: 2, r: 3 },
                            { x: 2, y: 3, z: 6, r: 7 }
                        ];
                        let base = tripel3D[Math.floor(Math.random() * tripel3D.length)];
                        let sx = Math.random() < 0.5 ? 1 : -1;
                        let sy = Math.random() < 0.5 ? 1 : -1;
                        let sz = Math.random() < 0.5 ? 1 : -1;
                        let k = Math.floor(Math.random() * 3) + 1;
                        let vx = base.x * k * sx;
                        let vy = base.y * k * sy;
                        let vz = base.z * k * sz;
                        soalTeks = `Tentukan panjang dari vektor hasil perkalian silang |<b>u</b> × <b>v</b>| pada gambar:<br><br><b>u</b> × <b>v</b> = ${drawVektor3D(vx, vy, vz)}`;
                        jawabanKunci = base.r * k;
                        
                    } else if (card.soalId === "B17") {
                        soalTeks = "Tentukan nilai x dari persamaan 3x + 6 = 21.";
                        jawabanKunci = 5;

                    } else if (card.soalId === "B18") {
                        soalTeks = "Barisan aritmetika dimulai dari 4 dengan beda 3. Berapakah suku ke-6?";
                        jawabanKunci = 19;

                    } else if (card.soalId === "B19") {
                        soalTeks = "Hitung nilai 2³ + 3².";
                        jawabanKunci = 17;

                    } else if (card.soalId === "B20") {
                        soalTeks = "Sebuah persegi panjang memiliki panjang 8 cm dan lebar 5 cm. Berapakah luasnya dalam cm²?";
                        jawabanKunci = 40;

                    } else if (card.soalId === "B21") {
                        soalTeks = "Segitiga memiliki panjang sisi 5 cm, 6 cm, dan 7 cm. Berapakah kelilingnya dalam cm?";
                        jawabanKunci = 18;

                    } else if (card.soalId === "B22") {
                        soalTeks = "Segitiga siku-siku memiliki sisi tegak 6 cm dan 8 cm. Berapakah panjang sisi miringnya?";
                        jawabanKunci = 10;

                    } else if (card.soalId === "B23") {
                        soalTeks = "Berapa rata-rata dari 6, 8, dan 10?";
                        jawabanKunci = 8;

                    } else if (card.soalId === "B24") {
                        soalTeks = "Lingkaran berdiameter 14 cm. Hitung kelilingnya dengan π = 22/7.";
                        jawabanKunci = 44;

                    } else if (card.soalId === "B25") {
                        soalTeks = "Akar terbesar dari persamaan x² + x − 6 = 0 adalah berapa?";
                        jawabanKunci = 2;

                    } else if (card.soalId === "B26") {
                        soalTeks = "Tentukan gradien garis yang melalui titik (1, 2) dan (5, 10).";
                        jawabanKunci = 2;

                    } else if (card.soalId === "B27") {
                        soalTeks = "Perbandingan dua bagian adalah 2 : 3. Jika jumlahnya 25, berapakah nilai bagian yang pertama?";
                        jawabanKunci = 10;

                    } else if (card.soalId === "B28") {
                        soalTeks = "Dua sudut segitiga adalah 45° dan 65°. Berapakah besar sudut ketiga?";
                        jawabanKunci = 70;

                    } else if (card.soalId === "B29") {
                        soalTeks = "Segitiga memiliki alas 12 cm dan tinggi 5 cm. Berapakah luasnya dalam cm²?";
                        jawabanKunci = 30;

                    } else if (card.soalId === "B30") {
                        soalTeks = "Tentukan panjang vektor (3, 4).";
                        jawabanKunci = 5;

                    } else if (card.soalId === "B31") {
                        soalTeks = "Akar terkecil dari persamaan x² − 7x + 12 = 0 adalah berapa?";
                        jawabanKunci = 3;

                    } else if (card.soalId === "B32") {
                        soalTeks = "Hitung 60% dari 50.";
                        jawabanKunci = 30;

                    } else {
                        let tipeSoal = Math.floor(Math.random() * 4); 
                        let rusuk = Math.floor(Math.random() * 4) + 2;
                        
                        if (tipeSoal === 0) { soalTeks = `Kubus ABCD.EFGH memiliki panjang rusuk ${rusuk} cm.\nBerapa cm³ Volume ruang kubus tersebut?`; jawabanKunci = Math.pow(rusuk, 3); } 
                        else if (tipeSoal === 1) { soalTeks = `Kubus ABCD.EFGH memiliki panjang rusuk ${rusuk} cm.\nBerapa cm² Luas Permukaan totalnya?`; jawabanKunci = 6 * Math.pow(rusuk, 2); } 
                        else if (tipeSoal === 2) { soalTeks = `Pada Kubus ABCD.EFGH berusuk ${rusuk} cm.\nBerapa nilai KUADRAT dari jarak titik A ke titik C (AC²)?`; jawabanKunci = 2 * Math.pow(rusuk, 2); } 
                        else { soalTeks = `Pada Kubus ABCD.EFGH berusuk ${rusuk} cm.\nBerapa nilai KUADRAT dari jarak titik A ke titik G (AG²)?`; jawabanKunci = 3 * Math.pow(rusuk, 2); }
                    }

        return { soalTeks, jawabanKunci };
    }
};

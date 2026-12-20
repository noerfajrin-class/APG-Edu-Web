const materiConfig = { tipe: "animasi", modeAnimasi: "3d", animasi: { mode: "3d", judul: "Simulasi 3D: Variabel dan Alamat Pointer", infoAwal: "Pointer p menyimpan alamat variabel a. Pindahkan arah pointer untuk menunjuk b.", kontrol: [{label:"Pindah Pointer",icon:"bi-arrow-left-right",variant:"btn-primary",onClick:"langkahPointer9()"},{label:"Reset",icon:"bi-arrow-counterclockwise",variant:"btn-secondary",onClick:"resetPointer9()"}], init: initPointer3D } };
const daftarSlide = [
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Pointer adalah variabel alamat</h5><p>Pointer menyimpan alamat memori variabel lain. Tipe pointer menunjukkan tipe data yang ditunjuk. Deklarasi <code>int *p</code> berarti p menunjuk ke integer.</p></div>'},
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Operator &amp; dan *</h5><pre class="bg-dark text-light p-3 rounded"><code>int a = 10;\nint *p = &amp;a;\nprintf("%d", *p); // 10\n*p = 15; // nilai a menjadi 15</code></pre><p><code>&amp;a</code> mengambil alamat a. <code>*p</code> melakukan dereference untuk membaca atau mengubah nilai di alamat tersebut.</p></div>'},
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Mengubah alamat yang ditunjuk</h5><pre class="bg-dark text-light p-3 rounded"><code>int a = 10, b = 25;\nint *p = &amp;a;\nprintf("%d\\n", *p); // 10\np = &amp;b;\nprintf("%d\\n", *p); // 25</code></pre><p>Pointer harus diberi alamat valid sebelum dereference. Pointer yang belum menunjuk objek valid tidak boleh digunakan untuk membaca atau menulis.</p></div>'},
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Coba amati simulasi</h5><ol><li>Perhatikan arah panah ketika p menunjuk a lalu b.</li><li>Prediksi nilai yang dicetak sebelum menjalankan kode.</li><li>Ubah nilai melalui <code>*p</code>, lalu tampilkan variabel yang ditunjuk.</li></ol><p>Pointer penting untuk array, parameter yang perlu mengubah data pemanggil, dan pengelolaan memori.</p></div>'},
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Pointer dan elemen array</h5><p>Nama array dapat digunakan sebagai alamat elemen pertama. Menambah satu pada pointer bertipe <code>int *</code> berpindah ke integer berikutnya, bukan sekadar satu byte.</p><pre class="bg-dark text-light p-3 rounded"><code>int nilai[] = {12, 24, 36};\nint *p = nilai;\nprintf("%d\\n", *p);       // 12\nprintf("%d\\n", *(p + 2)); // 36</code></pre><p>Operasi aritmetika pointer aman untuk posisi di dalam array yang sama dan satu posisi setelah elemen terakhir; posisi setelah itu tidak boleh di-dereference.</p></div>'},
{html:'<div class="py-2"><h5 class="fw-bold text-primary">Pointer ke pointer dan string</h5><pre class="bg-dark text-light p-3 rounded"><code>int angka = 7;\nint *p = &amp;angka;\nint **pp = &amp;p;\nprintf("%d", **pp); // 7\n\nchar teks[] = "C dasar";\nchar *q = teks;\nprintf("%c", *(q + 2)); // d</code></pre><p><code>int **pp</code> menyimpan alamat pointer <code>p</code>. Untuk string literal, jangan mengubah isi melalui pointer; gunakan array karakter bila isi perlu diedit.</p></div>'}
];
let scene9, camera9, renderer9, host9, arrow9, ready9 = false, target9 = 0;
function label9(text) {
 const c=document.createElement("canvas"); c.width=512; c.height=128;
 const x=c.getContext("2d"); x.fillStyle="#ffffff"; x.font="bold 48px Arial"; x.textAlign="center"; x.textBaseline="middle"; x.fillText(text,256,64);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true})); s.scale.set(3,.75,1); return s;
}
function initPointer3D() {
 if(ready9)return; host9=document.getElementById("canvas-3d"); if(!host9||typeof THREE==="undefined")return;
 scene9=new THREE.Scene(); scene9.background=new THREE.Color(0x000000);
 camera9=new THREE.PerspectiveCamera(42,1,.1,100); camera9.position.set(0,3,13); camera9.lookAt(0,0,0);
 renderer9=new THREE.WebGLRenderer({antialias:true}); host9.innerHTML=""; host9.appendChild(renderer9.domElement);
 scene9.add(new THREE.AmbientLight(0xffffff,0.8)); const light=new THREE.DirectionalLight(0xffffff,0.95); light.position.set(5,10,8); scene9.add(light);
 const grid=new THREE.GridHelper(14,14,0x0d9488,0x334155); grid.position.y=-3.2; scene9.add(grid);
 [-3,3].forEach((x,i)=>{const g=new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(2.7,2,1.2),new THREE.MeshStandardMaterial({color:i?0x5eead4:0x0d9488,roughness:.7}))); const t=label9(i?"int b = 25":"int a = 10"); t.position.set(0,0,.7); g.add(t); g.position.set(x,0,0); scene9.add(g);});
 const p=new THREE.Mesh(new THREE.BoxGeometry(2.6,.9,1),new THREE.MeshStandardMaterial({color:0x0f766e,roughness:.8})); p.position.set(0,-2.4,0); scene9.add(p); const pl=label9("int *p"); pl.position.set(0,-2.4,.6); scene9.add(pl);
 arrow9=new THREE.ArrowHelper(new THREE.Vector3(-1,0,0),new THREE.Vector3(0,-.8,0),2.8,0x14b8a6,.45,.25); scene9.add(arrow9);
 ready9=true; resizePointer9(); window.addEventListener("resize",resizePointer9); (function draw(){requestAnimationFrame(draw);renderer9.render(scene9,camera9);})();
}
function resizePointer9(){if(!ready9||!host9.clientWidth||!host9.clientHeight)return;camera9.aspect=host9.clientWidth/host9.clientHeight;camera9.updateProjectionMatrix();renderer9.setSize(host9.clientWidth,host9.clientHeight);}
function langkahPointer9(){if(!ready9)return;target9=1-target9;arrow9.setDirection(new THREE.Vector3(target9?1:-1,.25,0).normalize());setInfoPointer9(target9?"Pointer p sekarang menyimpan alamat variabel b (nilai 25).":"Pointer p sekarang menyimpan alamat variabel a (nilai 10).");}
function resetPointer9(){if(!ready9)return;target9=0;arrow9.setDirection(new THREE.Vector3(-1,0,0));setInfoPointer9("p menyimpan alamat a. Operator *p mengakses nilai yang ditunjuk.");}
function setInfoPointer9(t){const e=document.getElementById("info3d");if(e)e.innerHTML=t;}


import * as THREE from 'three';

// 1. Setup Scene, Camera, Renderer
const container = document.getElementById('webgl-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); // alpha: true agar transparan
renderer.setSize(window.innerWidth, window.innerHeight);
container.appendChild(renderer.domElement);

// 2. Tambahkan Objek 3D (Contoh: Partikel Field atau Dodecahedron Berputar)

// Objek: Dodecahedron Berputar
const geometry = new THREE.DodecahedronGeometry(2, 0); 
const material = new THREE.MeshStandardMaterial({ 
    color: 0x00ffff, 
    wireframe: true, 
    flatShading: true 
});
const dodecahedron = new THREE.Mesh(geometry, material);
scene.add(dodecahedron);

// 3. Pencahayaan
const ambientLight = new THREE.AmbientLight(0x404040, 5); // Cahaya lembut di semua arah
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 50, 100); // Cahaya titik yang terang
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

camera.position.z = 5;

// 4. Loop Animasi
function animate() {
    requestAnimationFrame(animate);

    // Animasi Objek
    dodecahedron.rotation.x += 0.005;
    dodecahedron.rotation.y += 0.01;

    // Animasi Kamera (Opsional: Membuat efek parallax dengan scroll)
    const t = document.body.getBoundingClientRect().top;
    // camera.position.x += t * -0.0002;
    // camera.rotation.y += t * -0.0001;
    
    renderer.render(scene, camera);
}
animate();

// 5. Penanganan Responsif
window.addEventListener('resize', () => {
    // Sesuaikan kamera dengan rasio baru
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Sesuaikan ukuran renderer
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimalisasi performa
});

// 6. JavaScript Tambahan (Efek Scroll)
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    // Jika posisi scroll lebih dari 50px, tambahkan kelas 'scrolled'
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dapatkan Elemen Modal dan Gambar di Modal
    const certificateModal = document.getElementById('certificateModal');
    const modalImage = document.getElementById('modalCertificateImage'); // Harus sama dengan ID di langkah 2
    const modalTitle = document.getElementById('certificateModalLabel');
    
    // Periksa apakah elemen modalImage ditemukan
    if (!modalImage) {
        console.error("Gagal menemukan elemen #modalCertificateImage. Cek ID di HTML.");
        return; // Hentikan eksekusi jika tidak ditemukan
    }

    // 2. Logika Pemuatan Gambar
    certificateModal.addEventListener('show.bs.modal', event => {
        const button = event.relatedTarget; 
        
        // Ambil SRC dari gambar yang diklik
        const src = button.getAttribute('data-certificate-src');
        const title = button.getAttribute('data-certificate-title');
        
        // TETAPKAN SRC GAMBAR BARU
        modalImage.src = src; 
        modalTitle.textContent = title;
        
        // Cek di Console apakah path-nya sudah benar
        console.log("Memuat gambar dari SRC:", src); 
    });
    
    // ... sisa kode lainnya ...
});
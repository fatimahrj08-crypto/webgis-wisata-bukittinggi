// ==========================================
// 1. DATASET GEOJSON (WGS 84 / EPSG:4326)
// ==========================================
const wisataGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        nama: "Jam Gadang",
        kategori: "Sejarah & Budaya",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Raya Bukittinggi - Payakumbuh, Benteng Ps. Atas",
        jam_buka: "08.00 - 22.00 WIB",
        tiket: "Gratis (area taman) / Menyesuaikan kebijakan",
        deskripsi: "Ikon utama Kota Bukittinggi yang dibangun tahun 1926 dan menjadi pusat aktivitas kota."
      },
      geometry: { type: "Point", coordinates: [100.3694, -0.3055] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Taman Panorama & Lubang Jepang",
        kategori: "Alam",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Panorama, Kayu Kubu",
        jam_buka: "08.00 - 17.30 WIB",
        tiket: "Rp15.000 - Rp25.000",
        deskripsi: "Menyuguhkan pemandangan tebing Ngarai Sianok dan terowongan bawah tanah peninggalan masa pendudukan Jepang."
      },
      geometry: { type: "Point", coordinates: [100.3627, -0.3077] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Benteng Fort de Kock & TMSBK",
        kategori: "Sejarah & Budaya",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Yos Sudarso, Benteng Ps. Atas",
        jam_buka: "08.00 - 18.00 WIB",
        tiket: "Rp15.000 - Rp25.000",
        deskripsi: "Benteng bersejarah di atas bukit yang terhubung dengan Taman Margasatwa dan Budaya Kinantan (TMSBK) lewat jembatan limpapeh."
      },
      geometry: { type: "Point", coordinates: [100.3703, -0.3025] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Museum Rumah Kelahiran Bung Hatta",
        kategori: "Sejarah & Budaya",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Soekarno - Hatta No. 37, Aur Tajungkang Tengah Sawah",
        jam_buka: "08.30 - 16.00 WIB",
        tiket: "Rp5.000 - Rp10.000",
        deskripsi: "Rumah kelahiran Proklamator RI Mohammad Hatta yang menyimpan koleksi sejarah dan arsip perjuangan."
      },
      geometry: { type: "Point", coordinates: [100.3736, -0.3046] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Janjiang Gudang (Janjang 40)",
        kategori: "Sejarah & Budaya",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Ahmad Yani, Bukittinggi",
        jam_buka: "24 Jam",
        tiket: "Gratis",
        deskripsi: "Jalur tangga ikonik yang menghubungkan kawasan kota atas dengan lembah/kawasan bawah di sekitar Ngarai Sianok."
      },
      geometry: { type: "Point", coordinates: [100.3652, -0.3052] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Pasar Atas & Pusat Kuliner Nasi Kapau",
        kategori: "Kuliner & Belanja",
        kecamatan: "Guguk Panjang",
        alamat: "Jl. Ahmad Yani / Pasar Atas",
        jam_buka: "08.00 - 21.00 WIB",
        tiket: "Gratis",
        deskripsi: "Pusat perbelanjaan suvenir, kain, serta kuliner khas Minangkabau seperti Nasi Kapau dan gulai tambusu."
      },
      geometry: { type: "Point", coordinates: [100.3688, -0.3042] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Taman Jam Gadang / Kawasan Kuliner Malam",
        kategori: "Kuliner & Belanja",
        kecamatan: "Guguk Panjang",
        alamat: "Pusat Kota Bukittinggi",
        jam_buka: "17.00 - 23.00 WIB",
        tiket: "Gratis",
        deskripsi: "Sentra jajanan dan kuliner sore hingga malam hari di sekitar pusat kota Bukittinggi."
      },
      geometry: { type: "Point", coordinates: [100.3698, -0.3061] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Puncak Lawang / Akses Utara Mandiangin",
        kategori: "Alam",
        kecamatan: "Mandiangin Koto Selayan",
        alamat: "Koridor Utara Kota Bukittinggi",
        jam_buka: "08.00 - 18.00 WIB",
        tiket: "Menyesuaikan",
        deskripsi: "Titik pantau lanskap perbukitan dan jalur wisata menuju kawasan dataran tinggi di bagian utara."
      },
      geometry: { type: "Point", coordinates: [100.3765, -0.2895] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Taman Ngarai Sianok Sisi Selatan",
        kategori: "Alam",
        kecamatan: "Mandiangin Koto Selayan",
        alamat: "Jl. Ngarai Sianok, Mandiangin Koto Selayan",
        jam_buka: "08.00 - 18.00 WIB",
        tiket: "Rp10.000 - Rp20.000",
        deskripsi: "Spot menikmati panorama jurang hijau Ngarai Sianok dan aliran Batang Sianok dari sisi selatan."
      },
      geometry: { type: "Point", coordinates: [100.3612, -0.3125] }
    },
    {
      type: "Feature",
      properties: {
        nama: "Kawasan Wisata & Kuliner Aur Birugo",
        kategori: "Kuliner & Belanja",
        kecamatan: "Aur Birugo Tigo Baleh",
        alamat: "Jl. Prof. Hamka, Aur Birugo Tigo Baleh",
        jam_buka: "08.00 - 21.00 WIB",
        tiket: "Gratis",
        deskripsi: "Kawasan strategis di bagian timur/selatan kota dengan akses mudah ke pusat perdagangan dan kuliner lokal."
      },
      geometry: { type: "Point", coordinates: [100.3815, -0.3135] }
    }
  ]
};

const fasilitasGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { nama: "Masjid Raya Pasar Atas", jenis: "Ibadah" },
      geometry: { type: "Point", coordinates: [100.3682, -0.3036] }
    },
    {
      type: "Feature",
      properties: { nama: "Masjid Jami' Birugo", jenis: "Ibadah" },
      geometry: { type: "Point", coordinates: [100.3792, -0.3118] }
    },
    {
      type: "Feature",
      properties: { nama: "Hotel Santika Bukittinggi", jenis: "Penginapan" },
      geometry: { type: "Point", coordinates: [100.3661, -0.3048] }
    },
    {
      type: "Feature",
      properties: { nama: "Grand Rocky Hotel Bukittinggi", jenis: "Penginapan" },
      geometry: { type: "Point", coordinates: [100.3718, -0.3068] }
    },
    {
      type: "Feature",
      properties: { nama: "SPBU Gulai Bancah / Sudirman", jenis: "SPBU" },
      geometry: { type: "Point", coordinates: [100.3748, -0.3089] }
    }
  ]
};

// Poligon perkiraan batas 3 kecamatan di Kota Bukittinggi (untuk visualisasi awal; ganti dengan SHP/GeoJSON resmi bila tersedia)
const kecamatanGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { kecamatan: "Guguk Panjang" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [100.3575, -0.2965],
          [100.3755, -0.2965],
          [100.3755, -0.3105],
          [100.3575, -0.3105],
          [100.3575, -0.2965]
        ]]
      }
    },
    {
      type: "Feature",
      properties: { kecamatan: "Mandiangin Koto Selayan" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [100.3560, -0.2855],
          [100.3825, -0.2855],
          [100.3825, -0.2965],
          [100.3755, -0.2965],
          [100.3755, -0.3160],
          [100.3560, -0.3160],
          [100.3560, -0.2855]
        ]]
      }
    },
    {
      type: "Feature",
      properties: { kecamatan: "Aur Birugo Tigo Baleh" },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [100.3755, -0.2965],
          [100.3885, -0.2965],
          [100.3885, -0.3180],
          [100.3755, -0.3180],
          [100.3755, -0.2965]
        ]]
      }
    }
  ]
};

// ==========================================
// 2. INISIALISASI PETA & BASEMAP
// ==========================================
const map = L.map("map").setView([-0.3055, 100.3694], 14);

const osmBasemap = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
});

const satBasemap = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 19,
    attribution: "Tiles &copy; Esri"
  }
);

osmBasemap.addTo(map);

L.control.layers(
  { "OpenStreetMap": osmBasemap, "Citra Satelit (Esri)": satBasemap },
  null,
  { position: "topright" }
).addTo(map);

// ==========================================
// 3. LAYER GROUPS & STYLING
// ==========================================
const wisataLayerGroup = L.layerGroup();
const fasilitasLayerGroup = L.layerGroup();
const kecamatanLayerGroup = L.layerGroup();
let bufferCircle = null;
let selectedWisata = null; // Menyimpan lokasi wisata yang terakhir diklik

const toggleWisataEl = document.getElementById("toggleWisata");
const toggleFasilitasEl = document.getElementById("toggleFasilitas");
const toggleKecamatanEl = document.getElementById("toggleKecamatan");
const radiusSelectEl = document.getElementById("radiusSelect");

if (toggleWisataEl.checked) wisataLayerGroup.addTo(map);
if (toggleFasilitasEl.checked) fasilitasLayerGroup.addTo(map);
if (toggleKecamatanEl.checked) kecamatanLayerGroup.addTo(map);

function getKategoriColor(kategori) {
  if (kategori === "Sejarah & Budaya") return "#dc2626";
  if (kategori === "Alam") return "#16a34a";
  if (kategori === "Kuliner & Belanja") return "#ea580c";
  return "#374151";
}

// Render Batas Kecamatan
L.geoJSON(kecamatanGeoJSON, {
  style: {
    color: "#059669",
    weight: 2,
    fillColor: "#10b981",
    fillOpacity: 0.12,
    dashArray: "4 4"
  },
  onEachFeature: (feature, layer) => {
    layer.bindTooltip(`Kec. ${feature.properties.kecamatan}`, { sticky: true });
  }
}).addTo(kecamatanLayerGroup);

// Render Fasilitas Pendukung
L.geoJSON(fasilitasGeoJSON, {
  pointToLayer: (feature, latlng) =>
    L.circleMarker(latlng, {
      radius: 7,
      fillColor: "#2563eb",
      color: "#ffffff",
      weight: 1.5,
      opacity: 1,
      fillOpacity: 0.9
    }),
  onEachFeature: (feature, layer) => {
    const p = feature.properties;
    const [lng, lat] = feature.geometry.coordinates;
    layer.bindPopup(`
      <div class="popup-content">
        <span class="popup-badge">Fasilitas: ${p.jenis}</span>
        <h3>${p.nama}</h3>
        <p><strong>Koordinat:</strong> ${lat.toFixed(4)}, ${lng.toFixed(4)}</p>
      </div>
    `);
  }
}).addTo(fasilitasLayerGroup);

document.getElementById("totalFasilitas").textContent = fasilitasGeoJSON.features.length;

// ==========================================
// 4. ANALISIS RADIUS FASILITAS (TURF.JS)
// ==========================================
function analyzeNearbyFacilities(latlng, namaWisata) {
  const radiusMeters = Number(radiusSelectEl.value);
  const radiusKm = radiusMeters / 1000;
  const originPoint = turf.point([latlng.lng, latlng.lat]);

  if (bufferCircle) {
    map.removeLayer(bufferCircle);
  }

  bufferCircle = L.circle([latlng.lat, latlng.lng], {
    radius: radiusMeters,
    color: "#15803d",
    weight: 1.5,
    fillColor: "#22c55e",
    fillOpacity: 0.1
  }).addTo(map);

  const nearbyList = [];

  fasilitasGeoJSON.features.forEach((f) => {
    const targetPoint = turf.point(f.geometry.coordinates);
    const distanceKm = turf.distance(originPoint, targetPoint, { units: "kilometers" });
    const distanceM = Math.round(distanceKm * 1000);

    if (distanceKm <= radiusKm) {
      nearbyList.push({
        nama: f.properties.nama,
        jenis: f.properties.jenis,
        jarak: distanceM
      });
    }
  });

  nearbyList.sort((a, b) => a.jarak - b.jarak);

  const infoBox = document.getElementById("nearbyInfo");
  if (nearbyList.length === 0) {
    infoBox.innerHTML = `<strong>${namaWisata}</strong><br/>Tidak ada fasilitas terdaftar dalam radius ${radiusMeters} m.`;
  } else {
    const itemsHtml = nearbyList
      .map((item) => `<li>${item.nama} (${item.jenis}) — <strong>${item.jarak} m</strong></li>`)
      .join("");
    infoBox.innerHTML = `<strong>${namaWisata}</strong> (radius ${radiusMeters} m):<ul>${itemsHtml}</ul>`;
  }
}

// ==========================================
// 5. FILTER, PENCARIAN & RENDER WISATA
// ==========================================
const searchInput = document.getElementById("searchInput");
const kategoriFilter = document.getElementById("kategoriFilter");
const kecamatanFilter = document.getElementById("kecamatanFilter");

function renderWisata() {
  wisataLayerGroup.clearLayers();

  const keyword = searchInput.value.trim().toLowerCase();
  const selectedKategori = kategoriFilter.value;
  const selectedKecamatan = kecamatanFilter.value;

  const filteredFeatures = wisataGeoJSON.features.filter((feature) => {
    const p = feature.properties;
    const matchKategori = selectedKategori === "all" || p.kategori === selectedKategori;
    const matchKecamatan = selectedKecamatan === "all" || p.kecamatan === selectedKecamatan;
    const matchKeyword =
      !keyword ||
      p.nama.toLowerCase().includes(keyword) ||
      p.kecamatan.toLowerCase().includes(keyword) ||
      p.deskripsi.toLowerCase().includes(keyword);

    return matchKategori && matchKecamatan && matchKeyword;
  });

  document.getElementById("totalWisata").textContent = filteredFeatures.length;

  const layer = L.geoJSON(
    { type: "FeatureCollection", features: filteredFeatures },
    {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 9,
          fillColor: getKategoriColor(feature.properties.kategori),
          color: "#ffffff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.95
        }),
      onEachFeature: (feature, marker) => {
        const p = feature.properties;
        const [lng, lat] = feature.geometry.coordinates;
        const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

        marker.bindPopup(`
          <div class="popup-content">
            <span class="popup-badge">${p.kategori}</span>
            <h3>${p.nama}</h3>
            <p><strong>Kecamatan:</strong> ${p.kecamatan}</p>
            <p><strong>Alamat:</strong> ${p.alamat}</p>
            <p><strong>Jam Buka:</strong> ${p.jam_buka}</p>
            <p><strong>Tiket:</strong> ${p.tiket}</p>
            <p>${p.deskripsi}</p>
            <a class="route-link" href="${gmapsUrl}" target="_blank" rel="noopener">
              Buka Rute di Google Maps &rarr;
            </a>
          </div>
        `);

        marker.on("click", () => {
          selectedWisata = { latlng: { lat, lng }, nama: p.nama };
          analyzeNearbyFacilities({ lat, lng }, p.nama);
        });
      }
    }
  );

  layer.addTo(wisataLayerGroup);
  if (toggleWisataEl.checked && !map.hasLayer(wisataLayerGroup)) {
    map.addLayer(wisataLayerGroup);
  }
}

// Event Listeners Filter, Radius & Layer
searchInput.addEventListener("input", renderWisata);
kategoriFilter.addEventListener("change", renderWisata);
kecamatanFilter.addEventListener("change", renderWisata);

radiusSelectEl.addEventListener("change", () => {
  if (selectedWisata) {
    analyzeNearbyFacilities(selectedWisata.latlng, selectedWisata.nama);
  }
});

toggleWisataEl.addEventListener("change", (e) => {
  if (e.target.checked) map.addLayer(wisataLayerGroup);
  else map.removeLayer(wisataLayerGroup);
});

toggleFasilitasEl.addEventListener("change", (e) => {
  if (e.target.checked) map.addLayer(fasilitasLayerGroup);
  else map.removeLayer(fasilitasLayerGroup);
});

toggleKecamatanEl.addEventListener("change", (e) => {
  if (e.target.checked) map.addLayer(kecamatanLayerGroup);
  else map.removeLayer(kecamatanLayerGroup);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  searchInput.value = "";
  kategoriFilter.value = "all";
  kecamatanFilter.value = "all";
  radiusSelectEl.value = "1000";
  selectedWisata = null;

  toggleWisataEl.checked = true;
  toggleFasilitasEl.checked = true;
  toggleKecamatanEl.checked = true;
  if (!map.hasLayer(wisataLayerGroup)) map.addLayer(wisataLayerGroup);
  if (!map.hasLayer(fasilitasLayerGroup)) map.addLayer(fasilitasLayerGroup);
  if (!map.hasLayer(kecamatanLayerGroup)) map.addLayer(kecamatanLayerGroup);

  if (bufferCircle) {
    map.removeLayer(bufferCircle);
    bufferCircle = null;
  }
  document.getElementById("nearbyInfo").textContent =
    "Klik salah satu titik wisata di peta untuk melihat fasilitas pendukung di sekitarnya.";
  map.closePopup();
  map.setView([-0.3055, 100.3694], 14);
  renderWisata();
});

// Render awal
renderWisata();

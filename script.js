/* =============================================
   ROLLING BANNER
   ============================================= */
   const track = document.getElementById('rollingTrack');
   const shapes = ['square', 'circle', 'square rotated'];
   
   // generate 2 set biar looping mulus
   for (let set = 0; set < 2; set++) {
       for (let i = 0; i < 20; i++) {
           const div = document.createElement('div');
           div.className = 'shape ' + shapes[i % shapes.length];
           track.appendChild(div);
       }
   }
   
   
   /* =============================================
      DATA KATEGORI SLIDER
      ============================================= */
   const categories = [
       {
           label: 'Suku',
           items: [
               {
                   name: 'Suku Baduy',
                   tag: 'Suku Adat',
                   emoji: '🌿',
                   img: 'https://akcdn.detik.net.id/visual/2019/05/04/9548e21d-2007-449a-b06e-107cd9258e7b_169.jpeg?w=1200',
                   desc: 'Suku Baduy adalah komunitas adat yang tinggal di pegunungan Kendeng, Lebak. Mereka mempertahankan cara hidup tradisional dengan menolak teknologi modern dan menjaga keselarasan dengan alam.',
                   details: [
                       { label: 'Lokasi', value: 'Kab. Lebak' },
                       { label: 'Bahasa', value: 'Sunda Kuna' },
                       { label: 'Populasi', value: '~26.000 jiwa' },
                       { label: 'Subsuku', value: 'Baduy Dalam & Luar' }
                   ]
               },
               {
                   name: 'Suku Sunda Banten',
                   tag: 'Suku',
                   emoji: '👘',
                   img: 'https://awsimages.detik.net.id/community/media/visual/2024/01/11/pakaian-adat-sunda_169.jpeg?w=650',
                   desc: 'Suku Sunda Banten adalah kelompok etnis dominan di Provinsi Banten. Mereka dikenal religius, ramah, dan memiliki tradisi budaya yang kuat seperti Pencak Silat dan seni musik tradisional.',
                   details: [
                       { label: 'Wilayah', value: 'Seluruh Banten' },
                       { label: 'Bahasa', value: 'Sunda Banten' },
                       { label: 'Agama', value: 'Islam (mayoritas)' },
                       { label: 'Tradisi', value: 'Pencak Silat' }
                   ]
               },
               {
                   name: 'Suku Jawa Serang',
                   tag: 'Suku',
                   emoji: '🏛️',
                   img: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Baduy_People_at_Seba_Baduy_event_2017.jpg',
                   desc: 'Jaseng (Jawa Serang) adalah komunitas keturunan Jawa yang telah lama menetap di Serang. Mereka memiliki dialek unik yang merupakan perpaduan bahasa Jawa dan Sunda khas Banten.',
                   details: [
                       { label: 'Lokasi', value: 'Kota Serang' },
                       { label: 'Bahasa', value: 'Jawa-Serang (Jaseng)' },
                       { label: 'Asal', value: 'Migrasi dari Jawa' },
                       { label: 'Ciri', value: 'Dwibahasa' }
                   ]
               }
           ]
       },
       {
           label: 'Warisan Budaya',
           items: [
               {
                   name: 'Benteng Speelwijk',
                   tag: 'Situs Bersejarah',
                   emoji: '🏰',
                   img: 'https://www.harianbanten.co.id/wp-content/uploads/2025/05/IMG_20250507_031930.jpg',
                   desc: 'Benteng Speelwijk dibangun VOC Belanda pada abad ke-17 di Banten Lama. Reruntuhan benteng ini menjadi saksi bisu sejarah panjang perdagangan dan kolonialisme di Banten.',
                   details: [
                       { label: 'Dibangun', value: '1682' },
                       { label: 'Lokasi', value: 'Banten Lama, Serang' },
                       { label: 'Oleh', value: 'VOC Belanda' },
                       { label: 'Status', value: 'Cagar Budaya' }
                   ]
               },
               {
                   name: 'Keraton Surosowan',
                   tag: 'Istana Bersejarah',
                   emoji: '🏯',
                   img: 'https://assets.promediateknologi.id/crop/0x0:0x0/1200x600/webp/photo/ketiknews/original/210426141753-kerat.jpg',
                   desc: 'Keraton Surosowan adalah bekas istana Kesultanan Banten yang dibangun pada abad ke-16. Meski kini tinggal reruntuhan, kompleks ini tetap menjadi ikon kejayaan peradaban Islam di Nusantara.',
                   details: [
                       { label: 'Era', value: 'Abad ke-16' },
                       { label: 'Lokasi', value: 'Banten Lama' },
                       { label: 'Pendiri', value: 'Sultan Maulana Hasanuddin' },
                       { label: 'Luas', value: '±3,6 ha' }
                   ]
               },
               {
                   name: 'Masjid Agung Banten',
                   tag: 'Masjid Bersejarah',
                   emoji: '🕌',
                   img: 'https://serangkota.go.id/po-content/uploads/whatsapp_image_2024-09-14_at_21_08_44.jpg',
                   desc: 'Masjid Agung Banten dibangun masa Sultan Maulana Hasanuddin. Menara setinggi 24 meter bergaya Eropa-Tionghoa menjadikannya salah satu masjid paling ikonik di Indonesia.',
                   details: [
                       { label: 'Dibangun', value: '1566' },
                       { label: 'Lokasi', value: 'Banten Lama' },
                       { label: 'Gaya', value: 'Jawa-Eropa-Tionghoa' },
                       { label: 'Status', value: 'Wisata Religi' }
                   ]
               }
           ]
       },
       {
           label: 'Agama',
           items: [
               {
                   name: 'Tradisi Pesantren',
                   tag: 'Keislaman',
                   emoji: '📖',
                   img: 'https://suaraislam.id/wp-content/uploads/2025/12/santriwati-alanwariyah.jpg',
                   desc: 'Banten dikenal sebagai pusat pendidikan Islam dengan ratusan pesantren yang tersebar di seluruh provinsi. Tradisi pesantren membentuk karakter masyarakat Banten yang religius dan berakhlak mulia.',
                   details: [
                       { label: 'Pesantren', value: '±1.500 lembaga' },
                       { label: 'Santri', value: 'Ratusan ribu' },
                       { label: 'Peran', value: 'Pendidikan & Dakwah' },
                       { label: 'Tokoh', value: 'KH. Tb. Hasan Basri' }
                   ]
               },
               {
                   name: 'Panjang Mulud',
                   tag: 'Tradisi Islam',
                   emoji: '🕯️',
                   img: 'https://cdn.antaranews.com/cache/1200x800/2020/10/17/Panjang-Mulud-Banten-171020-af-1.jpg',
                   desc: 'Panjang Mulud adalah tradisi peringatan Maulid Nabi Muhammad SAW yang unik dari Banten. Masyarakat mengarak berbagai hiasan dan makanan dalam prosesi meriah sebagai wujud kecintaan kepada Nabi.',
                   details: [
                       { label: 'Waktu', value: '12 Rabiul Awal' },
                       { label: 'Lokasi', value: 'Serang, Cilegon' },
                       { label: 'Jenis', value: 'Tradisi Islam' },
                       { label: 'Arak-arakan', value: 'Hasil bumi' }
                   ]
               },
               {
                   name: 'Ziarah Banten Lama',
                   tag: 'Wisata Religi',
                   emoji: '🌙',
                   img: 'https://cdn.antaranews.com/cache/360x240/2021/01/31/Banten-Lama-Pandemi-3101210-af-2.jpg',
                   desc: 'Kawasan Banten Lama menjadi tujuan ziarah ribuan peziarah setiap tahunnya. Makam para Sultan Banten dan ulama besar menjadi pusat spiritualitas yang menghubungkan masyarakat dengan sejarah keislaman Banten.',
                   details: [
                       { label: 'Lokasi', value: 'Banten Lama, Serang' },
                       { label: 'Makam Utama', value: 'Sultan Maulana Hasanuddin' },
                       { label: 'Peziarah', value: 'Ribuan/tahun' },
                       { label: 'Waktu Ramai', value: 'Maulid & Lebaran' }
                   ]
               }
           ]
       },
       {
           label: 'Budaya',
           items: [
               {
                   name: 'Debus',
                   tag: 'Seni Tradisi',
                   emoji: '🔥',
                   img: 'https://fajarnusantara.com/wp-content/uploads/2020/04/Tradisi-Debus-Tradisi-Ekstrem-dari-Banten-Yang-Masih-Terjaga-scaled.jpg',
                   desc: 'Debus adalah pertunjukan kekebalan tubuh yang memadukan seni, spiritual, dan bela diri. Para pelaku Debus mampu menahan tusukan benda tajam dan api berkat latihan fisik dan spiritual yang panjang.',
                   details: [
                       { label: 'Asal', value: 'Banten Lama' },
                       { label: 'Jenis', value: 'Seni Spiritual' },
                       { label: 'Warisan', value: 'Tak Benda Nasional' },
                       { label: 'Era', value: 'Abad ke-16' }
                   ]
               },
               {
                   name: 'Batik Banten',
                   tag: 'Seni Kerajinan',
                   emoji: '🎨',
                   img: 'https://lh6.googleusercontent.com/ORhKR2bZnG-DDNXacKhfE9s90ROyPvrEsOH0FwjmQdbvldFmD5AQkSaOtgajN_0t95tKq8nYNKo-NA_vKFPigRBSb-3Rq3qcakXQGvmp5oFi7jQaVjpZNeEqa9GoeOX8C2TsZ30gughj4d3PN0t_cg',
                   desc: 'Batik Banten mengambil inspirasi motif dari ornamen Kesultanan Banten dan budaya lokal. Warna khas biru-hitam-putih membedakannya dari batik daerah lain di Indonesia.',
                   details: [
                       { label: 'Asal', value: 'Kota Serang' },
                       { label: 'Motif', value: 'Surosowan, Tasikardi' },
                       { label: 'Warna', value: 'Biru, Hitam, Putih' },
                       { label: 'Status', value: 'Warisan Daerah' }
                   ]
               },
               {
                   name: 'Rampak Bedug',
                   tag: 'Seni Musik',
                   emoji: '🥁',
                   img: 'https://imgx.sonora.id/crop/0x0:0x0/700x465/filters:format(webp):quality(50)/photo/2024/01/11/rampakbedugjpg-20240111120428.jpg',
                   desc: 'Rampak Bedug adalah seni memukul bedug secara bersama-sama dengan ritme yang dinamis. Kesenian ini biasa ditampilkan saat perayaan keagamaan Islam dan festival budaya sebagai ungkapan kegembiraan.',
                   details: [
                       { label: 'Asal', value: 'Pandeglang' },
                       { label: 'Jenis', value: 'Seni Perkusi' },
                       { label: 'Alat', value: 'Bedug & Kendang' },
                       { label: 'Momen', value: 'Perayaan Islam' }
                   ]
               }
           ]
       }
   ];
   
   
   /* =============================================
      BUILD SLIDER
      ============================================= */
   const slidesTrack = document.getElementById('slidesTrack');
   const categoryTabs = document.getElementById('categoryTabs');
   
   // Build slides
   categories.forEach((cat, ci) => {
       const slide = document.createElement('div');
       slide.className = 'slide';
   
       const title = document.createElement('h2');
       title.className = 'slide-title';
       title.textContent = cat.label + ' di Provinsi Banten';
       slide.appendChild(title);
   
       const grid = document.createElement('div');
       grid.className = 'cards-grid';
   
       cat.items.forEach((item, ii) => {
           const card = document.createElement('div');
           card.className = 'item-card';
           card.innerHTML = `
               <div class="card-img">
                   <img
                       src="${item.img}"
                       alt="${item.name}"
                       onerror="this.parentElement.innerHTML='<div class=\\'card-img-placeholder\\'>${item.emoji}</div>'"
                   />
               </div>
               <div class="card-body">
                   <h3>${item.name}</h3>
                   <span>${item.tag}</span>
               </div>
           `;
           card.addEventListener('click', () => openModal(ci, ii));
           grid.appendChild(card);
       });
   
       slide.appendChild(grid);
       slidesTrack.appendChild(slide);
   });
   
   // Build category tabs
   categories.forEach((cat, i) => {
       const tab = document.createElement('button');
       tab.className = 'cat-tab' + (i === 0 ? ' active' : '');
       tab.textContent = cat.label;
       tab.addEventListener('click', () => goTo(i));
       categoryTabs.appendChild(tab);
   });
   
   function goTo(idx) {
       slidesTrack.style.transform = 'translateX(-' + (idx * 100) + '%)';
       document.querySelectorAll('.cat-tab').forEach((t, i) => {
           t.classList.toggle('active', i === idx);
       });
   }
   
   
   /* =============================================
      MODAL
      ============================================= */
   const modalOverlay = document.getElementById('modalOverlay');
   const modalClose = document.getElementById('modalClose');
   
   function openModal(ci, ii) {
       const item = categories[ci].items[ii];
   
       document.getElementById('modalTag').textContent = item.tag;
       document.getElementById('modalTitle').textContent = item.name;
       document.getElementById('modalDesc').textContent = item.desc;
   
       document.getElementById('modalImgWrap').innerHTML = `
           <img
               class="modal-img"
               src="${item.img}"
               alt="${item.name}"
               onerror="this.outerHTML='<div class=\\'modal-img-placeholder\\'>${item.emoji}</div>'"
           />
       `;
   
       document.getElementById('modalDetailGrid').innerHTML = item.details.map(d => `
           <div class="modal-detail-item">
               <div class="label">${d.label}</div>
               <div class="value">${d.value}</div>
           </div>
       `).join('');
   
       modalOverlay.classList.add('active');
       document.body.style.overflow = 'hidden';
   }
   
   function closeModal() {
       modalOverlay.classList.remove('active');
       document.body.style.overflow = '';
   }
   
   modalClose.addEventListener('click', closeModal);
   modalOverlay.addEventListener('click', (e) => {
       if (e.target === modalOverlay) closeModal();
   });
   document.addEventListener('keydown', (e) => {
       if (e.key === 'Escape') closeModal();
   });
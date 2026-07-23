const pages = document.querySelectorAll('.page');
const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item[data-view]');
const toast = document.getElementById('toast');

function refreshIcons(){ if(window.lucide) lucide.createIcons(); }
function showToast(message){ toast.textContent=message; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2200); }
function showPage(id){ pages.forEach(p=>p.classList.toggle('active',p.id===id)); window.scrollTo(0,0); refreshIcons(); }
function showView(name){ views.forEach(v=>v.classList.toggle('active',v.id===`view-${name}`)); navItems.forEach(n=>n.classList.toggle('active',n.dataset.view===name)); document.getElementById('sidebar').classList.remove('open'); window.scrollTo(0,0); refreshIcons(); }

document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showPage(el.dataset.go)}));
document.querySelectorAll('[data-open-view]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showPage('appPage');showView(el.dataset.openView)}));
navItems.forEach(item=>item.addEventListener('click',()=>showView(item.dataset.view)));
document.querySelectorAll('[data-view="profile"].avatar-btn').forEach(b=>b.addEventListener('click',()=>showView('profile')));

document.querySelectorAll('.toggle-password').forEach(btn=>btn.addEventListener('click',()=>{const input=document.getElementById(btn.dataset.target);input.type=input.type==='password'?'text':'password';refreshIcons();}));

document.getElementById('loginForm').addEventListener('submit',e=>{e.preventDefault();showPage('appPage');showView('dashboard');showToast('Berhasil masuk ke EduTask AI');});
document.getElementById('registerForm').addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('registerName').value.trim();if(name){document.getElementById('studentName').textContent=name.split(' ')[0];document.getElementById('profileName').textContent=name;document.querySelectorAll('.profile-avatar,.avatar-btn').forEach(el=>el.textContent=name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase());}showPage('appPage');showView('dashboard');showToast('Akun berhasil dibuat');});

function logout(){showPage('landingPage');showToast('Anda telah logout');}
document.getElementById('logoutBtn').addEventListener('click',logout);document.getElementById('profileLogout').addEventListener('click',logout);
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));

const chatMessages=document.getElementById('chatMessages');
document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput');const q=input.value.trim();if(!q)return;chatMessages.insertAdjacentHTML('beforeend',`<div class="message user">${q.replace(/[<>]/g,'')}</div>`);input.value='';setTimeout(()=>{chatMessages.insertAdjacentHTML('beforeend',`<div class="message ai"><span class="bot-avatar">AI</span><div><p><strong>Jawaban AI:</strong></p><p>${buildAnswer(q)}</p><div class="example-box">Tips: tuliskan pertanyaan yang lebih spesifik agar penjelasan menjadi lebih terarah.</div></div></div>`);chatMessages.scrollTop=chatMessages.scrollHeight;},450);});
function buildAnswer(q){const s=q.toLowerCase();if(s.includes('algoritma'))return'Algoritma adalah urutan langkah logis dan terstruktur untuk menyelesaikan suatu masalah. Dalam pemrograman, algoritma menjadi dasar sebelum menulis kode.';if(s.includes('database'))return'Database adalah kumpulan data yang disimpan secara terstruktur agar mudah dicari, diubah, dan dikelola menggunakan sistem manajemen basis data.';if(s.includes('ai')||s.includes('kecerdasan'))return'Artificial Intelligence adalah teknologi yang memungkinkan komputer meniru kemampuan manusia seperti belajar, memahami bahasa, mengenali pola, dan mengambil keputusan.';return`Pertanyaan tentang “${q}” dapat dijelaskan dengan memecah topik menjadi definisi, konsep utama, contoh penerapan, dan kesimpulan. Mulailah dari konsep dasarnya lalu hubungkan dengan contoh yang dekat dengan kehidupan sehari-hari.`}

document.getElementById('clearChat').addEventListener('click',()=>showToast('Riwayat chat tersedia pada versi backend'));

const summaryFile=document.getElementById('summaryFile');summaryFile.addEventListener('change',()=>{const f=summaryFile.files[0];if(!f)return;document.getElementById('summaryFileName').textContent=f.name;document.getElementById('summaryFileSize').textContent=(f.size/1024/1024).toFixed(2)+' MB';document.getElementById('summaryFileRow').classList.remove('hidden');setTimeout(()=>document.getElementById('summaryResult').classList.remove('hidden'),500);showToast('File berhasil dianalisis');});

document.getElementById('essayForm').addEventListener('submit',e=>{e.preventDefault();const topic=document.getElementById('essayTopic').value;document.getElementById('essayOutput').innerHTML=`<h3>I. Pendahuluan</h3><ul><li>Latar belakang ${topic}</li><li>Rumusan masalah</li><li>Tujuan penulisan</li></ul><h3>II. Pembahasan</h3><ol><li>Definisi dan konsep utama</li><li>Perkembangan topik</li><li>Dampak positif dan negatif</li><li>Studi kasus atau contoh penerapan</li></ol><h3>III. Kesimpulan</h3><ul><li>Ringkasan pembahasan</li><li>Saran pengembangan</li></ul>`;showToast('Kerangka berhasil dibuat');});

document.getElementById('citationForm').addEventListener('submit',e=>{e.preventDefault();const t=document.getElementById('citationTitle').value,a=document.getElementById('citationAuthor').value,y=document.getElementById('citationYear').value,p=document.getElementById('citationPublisher').value,s=document.getElementById('citationStyle').value;let out='';if(s==='IEEE')out=`${a}, “${t},” ${p}, ${y}.`;else if(s==='Harvard')out=`${a} (${y}) <em>${t}</em>. ${p}.`;else{const names=a.split(',').map(x=>x.trim());out=`${names[0]}, S., & ${names[1]||'Penulis'}, P. (${y}). <em>${t}</em>. ${p}.`;}document.getElementById('citationOutput').innerHTML=out;showToast('Sitasi berhasil dibuat');});
document.getElementById('copyCitation').addEventListener('click',async()=>{await navigator.clipboard.writeText(document.getElementById('citationOutput').innerText);showToast('Sitasi disalin');});

const modal=document.getElementById('taskModal');document.getElementById('addTaskBtn').addEventListener('click',()=>modal.classList.add('show'));document.getElementById('closeTaskModal').addEventListener('click',()=>modal.classList.remove('show'));modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
document.getElementById('taskForm').addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('taskName').value,s=document.getElementById('taskSubject').value,d=document.getElementById('taskDate').value;document.getElementById('taskList').insertAdjacentHTML('afterbegin',`<article class="task-item"><span class="task-icon violet"><i data-lucide="book-open-check"></i></span><div><h3>${n.replace(/[<>]/g,'')}</h3><p>${s.replace(/[<>]/g,'')} · <b>${d}</b></p></div><span class="status idle">Belum Mulai</span></article>`);modal.classList.remove('show');e.target.reset();refreshIcons();showToast('Tugas berhasil ditambahkan');});

document.getElementById('plagiarismFile').addEventListener('change',e=>{if(e.target.files[0]){setTimeout(()=>document.getElementById('plagiarismResult').classList.remove('hidden'),500);showToast('Dokumen selesai diperiksa')}});

document.getElementById('groupForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('groupInput'),msg=input.value.trim();if(!msg)return;document.getElementById('groupMessages').insertAdjacentHTML('beforeend',`<div class="group-message me"><b>Saya</b><p>${msg.replace(/[<>]/g,'')}</p></div>`);input.value='';});

document.querySelectorAll('.tabs').forEach(tab=>tab.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{tab.querySelectorAll('button').forEach(b=>b.classList.remove('active'));btn.classList.add('active')})));
refreshIcons();

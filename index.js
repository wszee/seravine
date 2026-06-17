const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
    console.log('\n======================================');
    console.log('SILAKAN SCAN QR CODE DI ATAS PAKAI WA');
    console.log('======================================\n');
});

client.on('ready', () => {
    console.log('Bot SERAVINE sudah online dan siap digunakan!');
});

client.on('message', async msg => {
    const pesan = msg.body.toLowerCase();

    if (pesan === '!format') {
        await msg.reply(`*SERAVINE / 5RV*
━━━━━━━━━━━━━━━━━━
Welcome to the squad. 
Please complete your data below:

* *Nama :* 
* *Askot :* 
* *ID ML (Server) :* 
* *Main Role :* 
━━━━━━━━━━━━━━━━━━
*Copy, isi, dan kirim kembali ke grup.*`);
    }
    
    if (pesan === '!rules') {
        await msg.reply(`*RULES SQUAD SERAVINE / 5RV*
━━━━━━━━━━━━━━━━━━
1. Minimal rank ex Mythic.
2. Aktif main minimal 3x seminggu.
3. Tidak toxic in-game maupun di luar game.
4. Bisa diajak koordinasi & kerja sama.
5. Siap war & push rank bareng.
6. Punya mic / voice call aktif (diutamakan).
7. Aktif bermain minimal 3x dalam seminggu.
8. No drama, no beef. ada drama? DM langsung bukan disini.
9. Wajib aktif, no ghosting lebih dari 2 minggu tanpa kabar = evaluasi keanggotaan.
10. Info main wajib dibaca. react atau balas kalau sudah dibaca.
11. Umur minimal 15+ tahun.`);
    }
});

client.initialize();
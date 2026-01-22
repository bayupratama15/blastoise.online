# $BLASTOISE Smart Contract Project

Ini adalah smart contract untuk Token Blastoise ($BLASTOISE). Contract ini berbasis ERC20 dengan fitur tambahan seperti pajak transaksi otomatis untuk marketing/dev (yang bisa dikurangi menjadi 0%), anti-bot, dan limit transaksi saat peluncuran.

## 📄 Detail Contract

- **Name**: Blastoise
- **Symbol**: BLASTOISE
- **Total Supply**: 1,000,000,000
- **Decimals**: 9
- **Initial Tax**: 20% (Buy/Sell) - untuk mencegah sniper
- **Final Tax**: 0% (Buy/Sell) - setelah 20 transaksi
- **Max Wallet**: 2% dari supply
- **Max Transaction**: 2% dari supply

## 🛠 Prerequisites

Untuk men-deploy contract ini, Anda memerlukan:
1.  **Metamask**: Wallet crypto yang terinstall di browser.
2.  **ETH**: Sejumlah Ethereum di jaringan Mainnet atau Testnet (Sepolia/Goerli) untuk gas fee.
3.  **Remix IDE**: Kita akan menggunakan Remix (compiler online) yang paling mudah.

## 🚀 Tutorial Deploy (Menggunakan Remix IDE)

Ikuti langkah-langkah ini untuk deploy ke Ethereum:

### Langkah 1: Persiapan Code
1. Buka [Remix Ethereum IDE](https://remix.ethereum.org/).
2. Buat file baru, misalnya `Blastoise.sol`.
3. Copy dan Paste seluruh kode dari file `Blastoise.sol` yang ada di folder ini ke dalam Remix.

### Langkah 2: Compile Contract
1. Klik tab **"Solidity Compiler"** (icon huruf S) di sidebar kiri.
2. Pastikan **Compiler** version set ke `0.8.24` (atau lebih tinggi).
3. Klik tombol biru **"Compile Blastoise.sol"**.
4. Pastikan tidak ada error merah.

### Langkah 3: Deploy Contract
1. Klik tab **"Deploy & Run Transactions"** (icon Ethereum) di sidebar kiri.
2. Pada dropdown **"Environment"**, pilih **"Injected Provider - MetaMask"**.
3. MetaMask akan pop-up, konfirmasi koneksi.
4. Pastikan address Wallet Anda muncul di field **Account**.
5. Pada dropdown **"Contract"**, pilih **"Blastoise"**.
6. Klik tombol **Deploy**. (Pastikan Anda punya cukup ETH untuk gas).
7. Konfirmasi transaksi di MetaMask.

### Langkah 4: Enable Trading (PENTING!)
Setelah contract ter-deploy, contract belum bisa diperdagangkan di Uniswap. Anda harus menambah liquidity dan mengaktifkan trading.

1. Di Remix, di bawah bagian "Deployed Contracts", buka contract Anda.
2. Siapkan ETH di contract untuk initial liquidity (Liquidity Awal). 
   - Anda bisa kirim ETH biasa ke address contract yang baru dibuat lewat Metamask.
   - Atau, saat memanggil fungsi `openTrading`, pastikan contract sudah memiliki ETH balance (karena contract ini logic-nya menggunakan balance contract untuk add liquidity).
   
   *Catatan: Contract ini didesain agar Anda mengirimkan token amount ke contract constructor secara otomatis (100% supply di contract address saat deploy, kecuali dikirim ke owner, tapi di code ini `_balances[address(this)] = _tTotal`, artinya supply ada di contract).*

   **Cara Benar Open Trading dengan Code ini:**
   1. Kirim sejumlah ETH (misal 1 ETH atau 0.5 ETH) ke **Address Smart Contract** yang baru saja Anda deploy. Ini akan menjadi pair Liquidity (ETH + Token).
   2. Kembali ke Remix, cari fungsi `openTrading` (warna oren/button).
   3. Klik `openTrading`.
   4. Konfirmasi transaksi di MetaMask.
   
   *Fungsi ini akan otomatis:*
   - Membuat pair di Uniswap.
   - Mengambil seluruh Token Supply di contract + seluruh ETH di contract.
   - Menambahkannya sebagai Liquidity Pool (LP).
   - Mengaktifkan swap.

### Langkah 5: Verify Contract (Opsional tapi Disarankan)
Untuk membuat contract Anda verified di Etherscan (ada centang hijau):
1. Buka [Etherscan](https://etherscan.io/) (atau testnet explorer).
2. Cari address contract Anda.
3. Klik tab "Contract" -> "Verify and Publish".
4. Pilih Settings:
   - Compiler Type: Single File
   - Compiler Version: v0.8.24
   - License: MIT
5. Paste code `Blastoise.sol` ke kotak code.
6. Hapus semua comment atau bagian imports jika error, tapi biasanya copy-paste full works fine.
7. Constructor Arguments: Contract ini tidak punya argumen constructor, jadi biarkan kosong.
8. Verify.

## ⚙️ Management Functions

Setelah deploy, Anda (Owner) bisa menggunakan fungsi-fungsi ini di Remix:

- **removeLimits()**: Menghapus batasan Max Wallet dan Max Tx. Lakukan ini setelah launch stabil.
- **manualSwap()**: Memaksa contract untuk menukar Token yang terkumpul dari tax menjadi ETH dan mengirim ke wallet marketing manual.
- **addBots(address[])**: Mem-blacklist address bot sniper (hati-hati menggunakan ini).
- **delBots(address[])**: Menghapus blacklist.
- **renounceOwnership()**: Melepas kepemilikan. **PERHATIAN**: Setelah ini Anda tidak bisa mengubah setting apapun lagi (tax, limit, dll). Lakukan hanya jika community meminta "Renounced".

## 🔗 Links

- **Website**: https://www.blastoise.online/
- **Twitter**: https://x.com/BlastoiseERC
- **Telegram**: https://t.me/BlastoiseERC

---
*Disclaimer: Contract ini adalah template standard untuk memecoin. Pastikan untuk melakukan audit mandiri sebelum deploy ke mainnet dengan dana besar.*

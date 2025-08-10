"use client";

export function Invoice() {
  return (
    <div className="w-full min-h-[70dvh] mx-auto bg-white shadow p-6 rounded-md border border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between md:gap-8">
        {/* Left section */}
        <div className="flex-1">
          <h2 className="text-lg font-bold mb-2">INVOICE TAGIHAN AIR</h2>
          <div className="text-sm mb-4">
            <p>
              Petugas: <strong>Ujang</strong>
            </p>
            <p>
              No. Tagihan: <strong>12345</strong>
            </p>
            <p>
              Nama Pelanggan: <strong>Joko Sutisno</strong>
            </p>
            <p>
              Alamat: <strong>Jl. Padjajaran No. 123, Kota Bandung</strong>
            </p>
            <p>
              Tanggal Tagihan: <strong>19/11/2023</strong>
            </p>
          </div>

          <h3 className="font-semibold border-b border-gray-300 pb-1 mb-2">
            Rincian Tagihan
          </h3>
          <div className="text-sm">
            <div className="flex justify-between border-b border-gray-200 py-1">
              <span>Deskripsi</span>
              <span>Jumlah (Rp)</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Biaya Air</span>
              <span>Rp 250.000</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Biaya Administrasi</span>
              <span>Rp 10.000</span>
            </div>
            <div className="flex justify-between font-semibold border-t border-gray-300 mt-2 pt-1">
              <span>Total Biaya</span>
              <span>Rp 260.000</span>
            </div>
            <p className="mt-2 text-xs italic">
              Terbilang (Dua Ratus Enam Puluh Ribu Rupiah)
            </p>
          </div>
        </div>

        {/* Right section */}
        <div className="flex-1 mt-6 md:mt-0 md:pl-4 border-t md:border-t-0 md:border-l border-gray-300 pt-4 md:pt-0">
          <h3 className="font-semibold mb-2">Metode Pembayaran:</h3>
          <ul className="text-sm list-disc list-inside space-y-1">
            <li>
              Transfer Bank ke rekening berikut:
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Bank: BCA</li>
                <li>Nomor Rekening: 1186652131</li>
                <li>Atas Nama: Meter Pams</li>
              </ul>
            </li>
            <li>
              Pembayaran melalui aplikasi PDAM Info:
              <ul className="list-disc list-inside ml-4">
                <li>Unduh aplikasi melalui Google Play Store.</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* Notes */}
      <div className="mt-6 text-sm">
        <h4 className="font-semibold">Catatan:</h4>
        <ul className="list-disc list-inside mt-1">
          <li>
            Pembayaran harus dilakukan paling lambat [Tanggal Jatuh Tempo].
          </li>
          <li>Harap simpan bukti pembayaran sebagai referensi.</li>
        </ul>
      </div>
    </div>
  );
}

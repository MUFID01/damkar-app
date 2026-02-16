import { openDB } from "idb";

export const dbPromise = openDB("damkar-db", 1, {
  upgrade(db) {
    db.createObjectStore("laporan", { keyPath: "id", autoIncrement: true });
  },
});

export async function simpanOffline(data) {
  const db = await dbPromise;
  await db.add("laporan", data);
}
export async function ambilSemuaLaporan() {
  const db = await dbPromise;
  return db.getAll("laporan");
}

export async function hapusLaporan(id) {
  const db = await dbPromise;
  return db.delete("laporan", id);
}

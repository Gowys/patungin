import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Patungin — Split the bill, not the friendship",description:"Hitung patungan tanpa bikin grup chat berubah jadi ruang sidang. Gratis dicoba, tanpa akun.",applicationName:"Patungin",openGraph:{title:"Patungin — Split the bill, not the friendship",description:"Patungan boleh ribet. Pertemanan jangan.",type:"website",locale:"id_ID"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="id"><body>{children}</body></html>}

import type {Metadata} from "next";
import "./globals.css";
import "./analysis.css";
import "./multimonth.css";
import "./tabs.css";
import "./landing.css";
import "./landing-icon.css";
import "./launch.css";
import "./uav.css";
import "./soil.css";
import "./camera.css";
import "./observations.css";
export const metadata:Metadata={title:"चायNova | Crop & Water Analyzer",description:"Analyze crop health and water requirements from monthly Sentinel-2 GeoTIFFs."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

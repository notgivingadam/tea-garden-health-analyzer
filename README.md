# Tea Garden Vegetation Health Analyzer

**चायNova — a web application for exploring tea-garden crop health, moisture conditions, and soil exposure using Sentinel-2 imagery.**

An initiative by **SkyNova Drones Pvt. Ltd.**

[GitHub repository](https://github.com/notgivingadam/tea-garden-health-analyzer)

## About the project

Tea gardens can show uneven vegetation growth, moisture stress, and exposed soil across different areas and seasons. This application brings satellite-derived index maps and field observations into one interface to help users identify areas that need closer inspection.

Users upload a tea-garden boundary and monthly satellite imagery, choose an analysis type, and inspect the resulting maps and pixel values. The application supports crop-health monitoring, moisture assessment, and visual interpretation of soil conditions.

## Web interface

### Landing page

![ChaiNova landing page](docs/images/chai1.png)

### Crop Health Analyzer

![Crop Health Analyzer interface](docs/images/chai2.png)

### Water Requirements Analyzer

![Water Requirements Analyzer interface](docs/images/chai3.png)

## What the website does

| Module | What it provides | Indices |
| --- | --- | --- |
| **Crop Health** | Vegetation maps and a combined relative health score | NDVI, EVI, SAVI, NDRE, GNDVI |
| **Water Requirements** | Water and moisture maps with a relative requirement score | NDWI, MNDWI, AWEI, WI2015, NDMI, MSI, GVMI, NMDI |
| **Soil Condition** | Surface-soil and vegetation-cover indicators with a relative exposure score | BI, BI2, BSI, SATVI, SAVI |

### Main features

- **Monthly imagery selection:** Load multiple GeoTIFFs and select the year and month to analyze.
- **Boundary overlay:** Display the uploaded tea-garden boundary over the raster maps.
- **Index visualization:** View individual index maps, formulas, and mean values.
- **Combined scores:** Explore a 0–100 relative score for each analysis module.
- **Pixel inspection:** Click a map to inspect index values, pixel coordinates, resolution, and a magnified view.
- **Field observations:** Record the garden name, observation date, and field notes, then export them as a text file.
- **Camera demonstration:** Preview an uploaded photograph alongside a matching stored annotated output, when available.
- **Camera location map:** Explore predefined camera-test locations on an interactive satellite basemap.

## How to use it

1. Open the website and launch the analyzer from the landing page.
2. Select **Crop Health**, **Water Requirements**, or **Soil Condition**.
3. Upload the tea-garden boundary as a **GeoPackage (`.gpkg`)** containing Polygon or MultiPolygon geometry.
4. Upload the monthly **multiband Sentinel-2 GeoTIFFs (`.tif` or `.tiff`)**.
5. Select a year and month, then click **Calculate selected month**.
6. Review the index maps and combined score. Click a location on the map to inspect its values.
7. Use **Record field observations** to document field findings and export your notes.

### Input data requirements

- Each imagery filename must include its year and month, for example `S2_2026_01_January.tif`.
- Supply one raster per month. If several files have the same year and month, the last selected entry is retained.
- Imagery must be georeferenced and use the band positions expected by the application. A custom band stack needs to be reordered before use.
- Crop analysis reads **B2, B3, B4, B5, and B8** from one-based raster positions **2, 3, 4, 5, and 8**.
- Water and soil analysis read **B2, B3, B4, B8, B11, and B12** from positions **2, 3, 4, 8, 11, and 12**; these modes require at least 12 bands.
- Prepare cloud-masked imagery on a common pixel grid before uploading. The application does not download satellite scenes or perform cloud masking.
- Use a boundary and raster coordinate reference system supported by the projection code. WGS84 and northern WGS84 UTM zones are supported by the current setup.

## How the analysis works

The application reads the uploaded raster in the browser, calculates spectral indices, and renders the results as coloured maps. It uses a reflectance-scaling heuristic to handle values stored on a 0–10,000 scale.

For the combined output, each index is normalized using its raster's 2nd and 98th percentiles. The normalized values are averaged, with direction adjustments for the water and soil modules, to produce a relative score from 0 to 100.

**These scores are screening indicators.** They are not calibrated measurements of yield, disease probability, irrigation volume, or soil nutrients. Because normalization is performed separately for each raster, combined scores are not directly comparable as absolute measurements across months.

The boundary is currently drawn as an outline; it does not clip the raster or restrict the displayed means to the garden polygon. For garden-specific summaries, clip the input imagery to the intended analysis area before uploading.

## Camera demonstration

The camera workflow displays stored test outputs rather than running a disease-detection model on new photographs.

For an uploaded image named `1.jpg`, the application looks for a corresponding file such as `public/camera_test_data/1_output.png`. If the output is unavailable, it displays **Output not found**. Available annotated outputs can be downloaded.

Camera-map coordinates and health labels come from predefined test records matched by filename. The current interface does not extract GPS coordinates from the uploaded photograph or infer its disease status.

## Technology stack

| Technology | Role |
| --- | --- |
| React and TypeScript | Application interface and analysis logic |
| Vinext and Vite | Application runtime and build tooling |
| GeoTIFF.js | Reading multiband satellite rasters |
| Proj4 | Transforming boundary coordinates |
| SQL.js | Reading GeoPackage boundary data in the browser |
| Leaflet | Interactive camera-location map |
| HTML Canvas and CSS | Raster rendering and interface styling |

Uploaded raster calculations and field-note export run in the browser. The satellite basemap requires an internet connection. Uploaded data and notes are not saved as persistent projects by the current interface.

## Run locally

Use **Node.js 22.13.0 or newer** and npm. The included scripts expect a Linux environment with Bash, `flock`, `curl`, and GNU `timeout`. On Windows, run these commands inside **WSL**, rather than native Command Prompt.

```bash
git clone https://github.com/notgivingadam/tea-garden-health-analyzer.git
cd tea-garden-health-analyzer
npm ci
npm run dev
```

Open the local URL printed in the terminal.

To build the application:

```bash
npm run build
```

Large rasters may require substantial browser memory. Start with a small, preprocessed garden-area raster when checking the workflow.

## Key project files

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/analyzer/page.tsx` | Crop, water, and soil tabs |
| `app/Analyzer.tsx` | Index calculations, maps, camera demonstration, and observations |
| `app/geo.ts` | GeoPackage parsing and boundary projection |
| `public/` | Images, icons, and browser assets |
| `public/camera_test_data/` | Camera-test metadata and optional annotated images |

## Intended use

Designed for exploring tea-garden imagery, supporting field visits, and demonstrating browser-based geospatial analysis. Interpret the maps alongside field observations and appropriately prepared satellite data.

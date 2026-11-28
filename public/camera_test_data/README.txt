COPY YOUR CAMERA TEST PAIRS INTO THIS FOLDER

Use matching base names:
1.png          -> 1_output.png
2.jpg          -> 2_output.jpg
3.jpeg         -> 3_output.png

Supported file extensions: .png, .jpg, .jpeg (upper- or lower-case).

When the user uploads an input such as 1.png, the Crop Health camera panel
looks for 1_output.png, 1_output.jpg, or 1_output.jpeg in this folder and
displays the first matching file.

Keep the input files here too so the complete test set remains together.

The file camera_locations.json assigns a tea-region name, latitude, longitude,
and Healthy/Diseased status to inputs 1 through 13. The Crop Location card uses
this catalogue when Get location is clicked.

For JPEG inputs, run `python scripts/embed_camera_geotags.py` from the project
root to write the assigned GPS coordinates into the files themselves.

# CV source

`cv.html` is the source for `public/Timilehin_Oripeloye_Design_Engineer_CV.pdf`.
Edit the HTML, then regenerate the PDF with headless Edge or Chrome:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD\..\public\Timilehin_Oripeloye_Design_Engineer_CV.pdf" "file:///$($PWD -replace '\\','/')/cv.html"
```

Keep it to two A4 pages, and keep the text selectable — it must stay parseable by
applicant tracking systems, so no screenshots or text-as-image.

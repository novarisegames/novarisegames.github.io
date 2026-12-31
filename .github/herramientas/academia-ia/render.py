"""Uso: python3 render.py diseno.html salida.jpg   (lienzo 1080x1350)"""
import sys, os, io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={"width": 1080, "height": 1350})
    g.goto("file://" + os.path.abspath(sys.argv[1])); g.wait_for_timeout(600)
    malas = g.evaluate("[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)")
    if malas: sys.exit("Faltan imagenes: %s" % malas)
    fuera = g.evaluate("[...document.querySelectorAll('h1,p,li,.t,.txt')].filter(e=>{const r=e.getBoundingClientRect();return r.right>1080||r.bottom>1350||r.left<0||r.top<0}).map(e=>e.textContent.slice(0,40))")
    if fuera: print("AVISO, texto fuera del lienzo:", fuera)
    Image.open(io.BytesIO(g.screenshot())).convert("RGB").save(sys.argv[2], quality=92); b.close()

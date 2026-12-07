# OTAROLA TI — Sitio Web Empresarial

> **"Soluciones tecnológicas para conectar, proteger y avanzar"**

Proyecto web empresarial completo, ligero y 100% responsive para **OTAROLA TI** (Costa Rica — Puntarenas y zonas de cobertura).

---

## 1. Abrir en Visual Studio Code y probar con Live Server

1. Descomprima el archivo `OTAROLA-TI.zip` en Windows (por ejemplo en `C:\Proyectos\OTAROLA-TI`).
2. Abra **Visual Studio Code**.
3. Seleccione **Archivo > Abrir carpeta...** (`File > Open Folder...`) y elija la carpeta `OTAROLA-TI`.
4. Si aún no tiene la extensión instalada, VS Code le sugerirá instalar **Live Server** (también puede buscar `ritwickdey.liveserver` en la pestaña Extensiones `Ctrl + Shift + X`).
5. Abra `index.html` y presione **Go Live** en la barra inferior derecha para visualizar el sitio en su navegador.

---

## 2. Configurar sus datos reales de contacto

Edite el archivo `assets/js/main.js` en las primeras líneas:

```javascript
const OTAROLA_CONFIG = {
  nombreComercial: "OTAROLA TI",
  eslogan: "Soluciones tecnológicas para conectar, proteger y avanzar",
  whatsappNumero: "50688888888", // Reemplazar con su número real (506 + 8 dígitos)
  telefonoVisible: "+506 8888-8888",
  correoComercial: "contacto@otarolati.cr",
  ubicacionCobertura: "Puntarenas y cobertura en Costa Rica"
};
```

---

## 3. Publicar en GitHub y Cloudflare Pages

1. Suba la carpeta `OTAROLA-TI` a un repositorio nuevo en **GitHub**.
2. Ingrese a **Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git**.
3. Seleccione su repositorio, deje el **Build command** vacío y el **Build output directory** en `/` (o vacío), y haga clic en **Save and Deploy**.
4. En **Custom domains**, agregue su dominio personalizado (`.cr` o `.com`) y apunte los DNS (Nameservers) de su registrador hacia Cloudflare para activar HTTPS gratuito automáticamente.

# Bitcoin Price Web

Página web que muestra el precio actual de Bitcoin en pesos chilenos (CLP) usando la API pública de Buda.com.

## 🚀 Características

- **Precio en tiempo real**: Obtenido desde Buda.com
- **Actualización automática**: Cada 15 minutos vía GitHub Actions
- **Fallback inteligente**: Si la API falla, muestra el precio anterior
- **Diseño responsive**: Funciona en móviles y desktop
- **Modo oscuro**: Soporte automático para dark mode
- **TypeScript**: Código tipado y seguro

## 🏗️ Arquitectura

- **Astro**: Framework para generación de sitios estáticos
- **Server-side rendering**: Obtiene el precio durante el build
- **GitHub Actions**: Rebuild y deploy cada 15 minutos
- **GitHub Pages**: Hosting gratuito

## 📦 Instalación y desarrollo

```bash
# Clonar repositorio
git clone <tu-repo-url>
cd bitcoin-price-web

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🤖 GitHub Actions

El sitio se actualiza automáticamente cada 15 minutos mediante GitHub Actions:

- **Schedule**: `*/15 * * * *` (cada 15 minutos)
- **Build**: Genera HTML con precio actual
- **Deploy**: Publica en GitHub Pages
- **Fallback**: Si API falla, usa precio anterior

## 📊 Fallback System

1. **API funciona**: Usa precio en tiempo real
2. **API falla**: Usa precio anterior almacenado
3. **Sin datos**: Usa precio de referencia (~$58M CLP)

## 🌐 Despliegue en GitHub Pages

1. **Configurar Pages**: Settings → Pages → Source: GitHub Actions
2. **Activar Actions**: El workflow se ejecutará automáticamente
3. **Actualizar**: Se puede ejecutar manualmente si es necesario

## 🛠️ Tecnologías

- [Astro](https://astro.build/) - Framework web
- [TypeScript](https://www.typescriptlang.org/) - Tipado
- [GitHub Actions](https://github.com/features/actions) - CI/CD
- [GitHub Pages](https://pages.github.com/) - Hosting
- [Buda.com API](https://buda.com/) - Datos de Bitcoin

## 📝 Licencia

MIT License
# La Marinera - Landing Page Teatro

Una landing page moderna y elegante para un evento teatral, desarrollada con HTML5, Bootstrap 5 y JavaScript vanilla.

## 🎭 Características

### Diseño y UX
- **Diseño responsivo** que se adapta a todos los dispositivos
- **Animaciones CSS** suaves y profesionales
- **Navegación fluida** con scroll suave
- **Interfaz intuitiva** y fácil de usar
- **Colores temáticos** inspirados en el teatro peruano

### Funcionalidades
- **Sección Hero** con call-to-action prominente
- **Información detallada** sobre la obra teatral
- **Galería de imágenes** con modal de visualización
- **Sistema de compra de entradas** con calculadora de precios
- **Formulario de contacto** con validación en tiempo real
- **Newsletter** para suscriptores
- **Calendario de funciones** con diferentes precios

### Tecnologías Utilizadas
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Flexbox y Grid
- **Bootstrap 5.3** - Framework CSS responsivo
- **JavaScript ES6+** - Interactividad y funcionalidades dinámicas
- **Font Awesome 6** - Iconos vectoriales
- **Google Fonts** - Tipografía web

## 📁 Estructura del Proyecto

```
lpmarinera/
├── index.html          # Página principal
├── styles.css          # Estilos personalizados
├── script.js           # JavaScript funcional
└── README.md           # Documentación
```

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno
- Conexión a internet (para CDNs de Bootstrap y Font Awesome)

### Instrucciones
1. Clona o descarga los archivos del proyecto
2. Abre `index.html` en tu navegador web
3. ¡Listo! La landing page está funcionando

### Para desarrollo local
```bash
# Si tienes Python instalado
python -m http.server 8000

# Si tienes Node.js instalado
npx http-server

# Luego visita http://localhost:8000
```

## 🎨 Personalización

### Colores
Los colores principales están definidos en variables CSS en `styles.css`:

```css
:root {
    --primary-color: #8B0000;      /* Rojo teatro */
    --secondary-color: #DAA520;    /* Dorado */
    --accent-color: #FF6B35;       /* Naranja */
    --dark-color: #2C2C2C;         /* Gris oscuro */
    --light-color: #F8F9FA;        /* Gris claro */
}
```

### Contenido
- Edita `index.html` para cambiar textos, imágenes y enlaces
- Modifica las fechas y precios de las funciones
- Actualiza la información del reparto
- Cambia las imágenes por las tuyas (recomendado: usar URLs de alta calidad)

### Funcionalidades
- El sistema de entradas calcula automáticamente descuentos
- Los formularios incluyen validación en tiempo real
- Las animaciones se activan al hacer scroll

## 📱 Responsive Design

La landing page está optimizada para:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (hasta 767px)

## ⚡ Características Técnicas

### Performance
- **Imágenes optimizadas** con lazy loading
- **CSS minificado** para carga rápida
- **JavaScript eficiente** con debouncing
- **Animaciones de hardware** aceleradas

### SEO y Accesibilidad
- **HTML semántico** para mejor SEO
- **Meta tags** apropiados
- **Alt text** en todas las imágenes
- **Contraste adecuado** para accesibilidad
- **Navegación por teclado** soportada

### Navegadores Soportados
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🔧 Funcionalidades Principales

### 1. Sistema de Navegación
- Navegación fija con efecto de scroll
- Highlighting automático de sección activa
- Scroll suave entre secciones

### 2. Sistema de Entradas
- Selección de función y cantidad
- Cálculo automático de precios
- Descuentos por cantidad (10% para 4+ entradas)
- Modal de compra con validación

### 3. Galería Interactiva
- Modal para vista ampliada
- Efectos de hover
- Lazy loading de imágenes

### 4. Formularios
- Validación en tiempo real
- Feedback visual inmediato
- Mensajes de éxito/error
- Protección contra spam

### 5. Animaciones
- Fade-in al hacer scroll
- Efectos de hover en cards
- Transiciones suaves
- Parallax en hero section

## 🎯 Posibles Mejoras

### Funcionalidades Adicionales
- [ ] Integración con pasarela de pago real
- [ ] Sistema de reservas con calendario
- [ ] Galería de videos
- [ ] Testimonios de usuarios
- [ ] Blog de noticias
- [ ] Integración con redes sociales
- [ ] Chat en vivo
- [ ] Mapa interactivo del teatro

### Optimizaciones Técnicas
- [ ] Service Worker para cache
- [ ] Compresión de imágenes WebP
- [ ] Critical CSS inline
- [ ] Lazy loading de componentes

## 🐛 Solución de Problemas

### Imágenes no cargan
- Verifica conexión a internet
- Las imágenes usan Unsplash como placeholder
- Reemplaza URLs por imágenes locales si es necesario

### JavaScript no funciona
- Verifica que Bootstrap esté cargando correctamente
- Abre la consola del navegador para ver errores
- Asegúrate de que `script.js` esté enlazado correctamente

### Estilos no se aplican
- Verifica que `styles.css` esté enlazado
- Comprueba que Bootstrap se carga antes de los estilos personalizados
- Limpia cache del navegador

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:

1. Revisa la documentación
2. Verifica los requisitos del navegador
3. Comprueba la consola de desarrollador
4. Contacta al desarrollador

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ para el arte teatral peruano**

🎭 *"El teatro es poesía que sale del libro y se hace humana"* - Federico García Lorca
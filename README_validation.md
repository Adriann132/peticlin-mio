# Peticlín - Sistema de Calidad

He configurado un sistema de validación, linting y pruebas unitarias para tu proyecto.

## 1. Script Todo-en-Uno (Windows)
Puedes ejecutar el script de PowerShell para una revisión rápida sin necesidad de instalar nada (excepto conexión a internet para la validación HTML):

```powershell
.\validar_todo.ps1
```

## 2. Entorno Profesional (Node.js)
Si tienes Node.js instalado, puedes usar herramientas industriales:

### Instalación
```bash
npm install
```

### Comandos disponibles
- `npm run lint`: Revisa errores en JS, CSS y HTML.
- `npm run validate`: Valida tu HTML contra los estándares de la W3C.
- `npm test`: Ejecuta las pruebas unitarias con Jest.
- `npm run check-all`: Ejecuta todo lo anterior.

## 3. Pruebas Unitarias
He creado `utils.js` con lógica independiente y `utils.test.js` con las pruebas. Esto te permite probar funciones matemáticas o de validación sin necesidad de abrir el navegador.

---
*Hecho por Antigravity*

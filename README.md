# Citas - React Native App

Una aplicación móvil desarrollada con React Native y Expo para gestión de citas.

## 📱 Características

- Aplicación móvil multiplataforma (iOS, Android, Web)
- Navegación con pestañas inferiores
- Pantalla de inicio (Splash Screen)
- Interfaz moderna y responsiva

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil
- **Expo** - Plataforma para desarrollo React Native
- **React Navigation** - Navegación entre pantallas
- **React** 19.0.0
- **Expo SDK** ~53.0

## 📋 Prerrequisitos

Antes de ejecutar la aplicación, asegúrate de tener instalado:

1. **Node.js** (versión 16 o superior)
   - Descargar desde: https://nodejs.org/

2. **Expo CLI** (instalación global)
   ```bash
   npm install -g @expo/cli
   ```

3. **Expo Go App** en tu dispositivo móvil:
   - **Android**: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)

## 🚀 Instalación y Ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/LilianZM/SD.git
cd SD
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar la aplicación

#### Modo desarrollo (recomendado):
```bash
npm start
# o
expo start
```

#### Para Android:
```bash
npm run android
# o
expo start --android
```

#### Para iOS:
```bash
npm run ios
# o
expo start --ios
```

#### Para Web:
```bash
npm run web
# o
expo start --web
```

## 📱 Ejecutar en tu dispositivo

1. Después de ejecutar `npm start`, aparecerá un código QR en la terminal
2. Abre la app **Expo Go** en tu dispositivo móvil
3. Escanea el código QR con la cámara (iOS) o con Expo Go (Android)
4. La aplicación se cargará automáticamente en tu dispositivo

## 🔧 Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo Expo
- `npm run android` - Inicia la app en Android
- `npm run ios` - Inicia la app en iOS  
- `npm run web` - Inicia la app en el navegador web

## 📂 Estructura del Proyecto

```
citas/
├── App.js                 # Componente principal de la aplicación
├── app.json              # Configuración de Expo
├── package.json          # Dependencias y scripts
├── assets/               # Imágenes, iconos y recursos
├── src/
│   ├── components/       # Componentes reutilizables
│   ├── navigation/       # Configuración de navegación
│   └── screens/          # Pantallas de la aplicación
└── node_modules/         # Dependencias instaladas
```

## 🐛 Solución de Problemas

### Error: Metro bundler issues
```bash
# Limpiar caché de Expo
expo start --clear
```

### Error: Node modules
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: Puerto ocupado
```bash
# Usar un puerto diferente
expo start --port 19001
```

## 📝 Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo una licencia privada.

## 👥 Autor

**LilianZM** - [GitHub](https://github.com/LilianZM)

---

## 🆘 Soporte

Si tienes problemas ejecutando la aplicación:

1. Verifica que tengas todas las dependencias instaladas
2. Asegúrate de usar la versión correcta de Node.js
3. Intenta limpiar la caché con `expo start --clear`
4. Revisa que tu dispositivo y computadora estén en la misma red WiFi

¡Disfruta desarrollando con React Native y Expo! 🎉

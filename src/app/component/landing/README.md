# Landing Component

## Descripción
Componente de página de bienvenida con una animación de Pacman persiguiendo a Ghosty.

## Características
- ✨ Animación SVG de Pacman con boca animada
- 👻 Ghosty huyendo con efecto de movimiento
- 🎨 Fondo con patrón de cuadrícula (grid-pattern)
- ⏱️ Redirección automática a `/auth` después de 4 segundos
- 📱 Responsive y compatible con SSR

## Animaciones
1. **Pacman**: 
   - Flotación vertical suave
   - Boca abriendo y cerrando
   - Parpadeo de ojos
   
2. **Ghosty**:
   - Efecto de "huída" con deformación
   - Movimiento hacia la derecha

3. **Conjunto**:
   - Ambos personajes se mueven de izquierda a derecha
   - Salen de pantalla al final de la animación

## Duración
- Animación completa: 4 segundos
- Redirección automática al completar

## Uso
El componente se carga automáticamente al acceder a la ruta raíz `/` o `/landing`.

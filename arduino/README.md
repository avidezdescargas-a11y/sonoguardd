# SonoGuard + Arduino UNO
Supuesto: Arduino UNO con módulo de micrófono de salida analógica de audio (por ejemplo MAX4466, sin AGC). No se encontró el sketch anterior en el ZIP.

- AO/OUT → A0, GND → GND, VCC → alimentación compatible con el módulo (5 V solo si está especificado). No usar DO. La salida debe permanecer entre 0 y 5 V.
- Abrir `SonoGuard_UNO/SonoGuard_UNO.ino` en Arduino IDE, seleccionar placa UNO y puerto, cargar. Cerrar el monitor serial antes de conectar desde la web.
- Abrir SonoGuard por HTTPS (GitHub Pages) o localhost, iniciar sesión en Chrome/Edge de escritorio, pulsar Conectar Arduino UNO y seleccionar el puerto USB.
- El sensor mide RMS relativo, no dB SPL certificados. El administrador puede calibrar con sonómetro, independientemente del micrófono PC. Usar ganancia fija y evitar saturación. El espectro está disponible con el nuevo sketch SGF; el código antiguo SG solo proporciona el nivel. El modo PC conserva el espectro original.
- La cámara y el informe WhatsApp siguen utilizando el micrófono del dispositivo, tal como en la versión original. Arduino se integra en el panel de monitoreo y su historial/alertas/tendencia. Si no llegan datos, se indica sin datos y se suspenden las alertas. No se necesita servidor adicional.

## Espectro y LEDs
Carga el nuevo sketch con el sensor AO en A0 y LEDs D8 verde, D9 amarillo, D10 rojo (cada LED con resistencia 220–330 ohmios hacia GND). Mantén silencio 3 segundos al iniciar. Sensibilidad predeterminada 40%. Cierra el monitor serial antes de conectar la web.
El protocolo SGF transmite 512 muestras ADC reales a 8 kHz por USB, y el navegador calcula la FFT. La resolución nominal es 15.625 Hz y Nyquist 4 kHz; las bandas completas hasta 3150 Hz pueden mostrarse cuando contienen un bin. Las demás quedan sombreadas. El espectro es relativo, sin sustracción de ruido de fondo, y no equivale a un sonómetro. El protocolo antiguo SG sigue funcionando para nivel únicamente. El micrófono del PC conserva su espectro original. Si cambias la sensibilidad del sketch, ajusta el factor .4 en arduino-spectrum.js para mantener la escala espectral.

## Diagnóstico
Si se muestra código antiguo (SG), vuelve a cargar el sketch de esta carpeta. En el monitor serial a 115200, las líneas deben comenzar con SGF, seguidas del nivel y 1536 caracteres hexadecimales. Cierra el monitor antes de conectar la página.

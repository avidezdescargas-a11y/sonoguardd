# SonoGuard + Arduino UNO
Supuesto: Arduino UNO con módulo de micrófono de salida analógica de audio (por ejemplo MAX4466, sin AGC). No se encontró el sketch anterior en el ZIP.

- AO/OUT → A0, GND → GND, VCC → alimentación compatible con el módulo (5 V solo si está especificado). No usar DO. La salida debe permanecer entre 0 y 5 V.
- Abrir `SonoGuard_UNO/SonoGuard_UNO.ino` en Arduino IDE, seleccionar placa UNO y puerto, cargar. Cerrar el monitor serial antes de conectar desde la web.
- Abrir SonoGuard por HTTPS (GitHub Pages) o localhost, iniciar sesión en Chrome/Edge de escritorio, pulsar Conectar Arduino UNO y seleccionar el puerto USB.
- El sensor mide RMS relativo, no dB SPL certificados. El administrador puede calibrar con sonómetro, independientemente del micrófono PC. Usar ganancia fija y evitar saturación. El espectro no está disponible en modo Arduino: no se inventan frecuencias. El modo PC conserva el espectro original.
- La cámara y el informe WhatsApp siguen utilizando el micrófono del dispositivo, tal como en la versión original. Arduino se integra en el panel de monitoreo y su historial/alertas/tendencia. Si no llegan datos, se indica sin datos y se suspenden las alertas. No se necesita servidor adicional.

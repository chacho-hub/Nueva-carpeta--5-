Cómo funciona

El sistema permite ingresar datos de producción rural mediante un formulario web. El usuario escribe el producto, la cantidad, la unidad de medida, el día y el responsable del registro. Al presionar el botón “Validar registro”, el sistema revisa si los campos están completos y si la cantidad es válida. Después muestra mensajes de error, advertencia o éxito según el caso.

Cómo ejecutarlo
Abrir la carpeta del proyecto en Visual Studio Code.
Abrir el archivo index.html.
Ejecutar la página con la extensión Live Server o abrir el archivo en el navegador.
Ingresar datos en el formulario.
Presionar el botón “Validar registro”.
Revisar los mensajes mostrados y verificar que no existan errores en la consola del navegador.
Pruebas realizadas
Prueba realizada	Resultado
Campos vacíos	El sistema mostró mensaje de error.
Cantidad negativa	El sistema mostró advertencia.
Texto en cantidad	El sistema detectó error numérico.
Cantidad muy alta	El sistema mostró advertencia.
Datos correctos	El sistema mostró registro válido.
Revisión en consola	No aparecieron errores críticos.
Respuestas de reflexión
1. ¿Qué error fue más difícil de detectar durante el desarrollo?

El error más difícil fue corregir las rutas de los archivos CSS y JavaScript porque la página no cargaba correctamente.

2. ¿Qué herramienta te ayudó más a revisar el funcionamiento del proyecto?

La consola del navegador ayudó más porque mostraba los errores exactos del sistema.

3. ¿Por qué es importante validar los datos antes de procesarlos?

Porque evita errores, datos incorrectos y problemas en los cálculos o registros.

4. ¿Qué diferencia encontraste entre un error visible y un error lógico?

El error visible aparece directamente en pantalla, mientras que el error lógico permite ejecutar el programa pero produce resultados incorrectos.

5. ¿Cómo podrías mejorar este artefacto en una siguiente versión?

Agregando almacenamiento de datos, gráficos y una mejor interfaz visual.

6. ¿Cómo se relaciona esta actividad con la creación de páginas web reales?

Porque enseña a validar información, corregir errores y probar sistemas antes de entregarlos a los usuarios.
function escribirYEnter(element, var_TextoMensajeIA) {
    try {
        let elemento = document.getElementsByClassName("ProseMirror")[0];
        
        if (!elemento) {
            throw new Error("No se encontró ningún elemento con la clase 'ProseMirror'");
        }

		 elemento.focus();
        // Escribir el mensaje
        elemento.innerText = var_TextoMensajeIA;

        // Enfocar el elemento

       
		return true;
	

    } catch (error) {
        console.error("Error en escribirYEnter:", error.message);
		
	 
    } finally {
        console.log("Ejecución de escribirYEnter finalizada");
    }
}


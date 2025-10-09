function buscoElementoPrint(element, var_TextoMensajeIA) {
    try {
        let elemento = document.getElementsByClassName("cursor-pointer")[3];
        
        if (!elemento) {
            throw new Error("No se encontró ningún elemento con la clase 'cursor-pointer");
        }

		return true;

    } catch (error) {
        console.error("Error en buscoElementoPrint:", error.message);
		return false;
    } finally {
        console.log("Ejecución de buscoElementoPrint finalizada");
    }
}


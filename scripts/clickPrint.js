function(element, var_clickDescargaFormato) {
try {
     let elemento= document.getElementsByClassName('cursor-pointer')[var_clickDescargaFormato];
	  if (elemento) {
	    elemento.focus();
  		elemento.click(); 
		return true
		} else {
		return false;
		}
    } catch (error) {
         return false;
    } finally {
        return false;
    }
};



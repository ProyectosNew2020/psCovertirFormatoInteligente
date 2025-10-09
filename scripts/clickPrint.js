function() {
try {
      document.getElementsByClassName('cursor-pointer')[3].click();
    } catch (error) {
         return false;
    } finally {
        return true;
    }
};
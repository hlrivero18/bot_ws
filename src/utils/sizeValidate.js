const maxSize = 25 * 1024 * 1024;
const sizeValidate = (size, fallBack)=>{
  if (size && size > maxSize) {
        return fallBack(
            '❌ El archivo es demasiado grande.\n' +
            'El tamaño máximo permitido es *25MB*.'
        );
    }  
}

export default sizeValidate

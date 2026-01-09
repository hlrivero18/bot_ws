function nameBankValidate(str, fallBack) {
  const soloLetras = /^[a-zA-Z\s]+$/.test(str);
  if (!soloLetras) {
    return fallBack("❌ El nombre del banco no debe contener solo letras. Por favor, ingresa de nuevo el nombre del banco.");
  }

  const longitudValida = str.trim().length > 3 && str.length <= 50;
  if(!longitudValida){
    return fallBack("❌ El nombre del banco debe tener más de 3 caracteres y menos de 50 caracteres. Por favor, ingresa de nuevo el nombre del banco.");
  }

  return true;
}

export default nameBankValidate;
const yearValidate = (str) => {
  if (!/^[0-9]+$/.test(str)) {
    return false;
  }
  const numero = parseInt(str, 10);
  const anioActual = new Date().getFullYear() + 1;

  return numero <= anioActual;
}

export default yearValidate;
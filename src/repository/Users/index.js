import adapterDB from "../../dbAdapter/index.js"

const userValidateAsync = (phone, state) => {
  return new Promise((resolve, reject) => {

    const query = `
      SELECT cuit
      FROM bot_peristome.Usuarios 
      WHERE telefono = ?
    `;

    adapterDB.db.execute(query, [phone], (err, res) => {

        if (err) {
            return reject(err);
        }

        if (!res || res.length === 0) {
            return resolve(false);
        }
        
        const cuils = res.map(user => user.cuit);
        console.log('CUILs encontrados:', cuils);
        state.update({cuils_encontrados: JSON.stringify(cuils)})
        resolve(cuils);
    });
  });
};

export default userValidateAsync;

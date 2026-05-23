import sequelize from "../models/database.js"

const getAll = async () => {
    const clientes = await sequelize.models.Cliente.findAll({
        order: [['Dni', 'ASC']]
    })
    return clientes
}

const create = async (cliente) => {
    const resultado = await sequelize.models
    .Cliente.create({
        Dni: cliente.Dni,
        Calificacion: cliente.Calificacion,
        NombreCompleto: cliente.NombreCompleto,
        Frecuente: cliente.Frecuente, 
    })
    
    return resultado
}

export default  {
    getAll,
    create,
}
import Sequelize from "sequelize";
import ClienteModel from "./cliente.js";

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './clientes.db'
})

sequelize.define(
    'Cliente',
    ClienteModel.ClienteAttributes,
    ClienteModel.ClienteOptions
)

try {
    await sequelize.sync()
}
catch (err){
    console.log({msg: err.message})
}

export default sequelize

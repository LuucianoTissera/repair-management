import { DataTypes } from "sequelize";

const ClienteAttributes = {
    Id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoincrement: true
    },
    Dni: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "El DNI del ingresante es necesario"
            }
        }
    },

    Calificacion: {
        type: DataTypes.STRING
    },

    NombreCompleto: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "Nombre es necesario"
            }
        }
    },


    Frecuente: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        validate: {
            notEmpty: {
                args: true,
                msg: "Frecuente es necesario"
            }
        }
    }
}

const ClienteOptions = {
    timestamps: false
}

export default {
    ClienteAttributes: ClienteAttributes,
    ClienteOptions: ClienteOptions
}

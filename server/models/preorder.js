import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Preorder extends Model {
    static associate(models) {
      Preorder.belongsTo(models.Phone, {
        foreignKey: 'phoneId',
        as: 'phone',
      });
    }
  }

  Preorder.init(
    {
      orderDate: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM('pending', 'confirmed', 'done'),
        allowNull: false,
        defaultValue: 'pending',
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
        },
      },

      customerPhone: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      phoneId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Preorder',
      underscored: true,
    }
  );

  return Preorder;
};

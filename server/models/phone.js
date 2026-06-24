import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Phone extends Model {
    static associate(models) {
      Phone.hasMany(models.Preorder, {
        foreignKey: 'phoneId',
        as: 'preorders',
      });
    }
  }

  Phone.init(
    {
      model: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Model is required',
          },
          notEmpty: {
            msg: 'Model cannot be empty',
          },
          len: {
            args: [2, 50],
            msg: 'Model length must be from 2 to 50 characters',
          },
        },
      },

      brand: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Brand is required',
          },
          notEmpty: {
            msg: 'Brand cannot be empty',
          },
          len: {
            args: [2, 50],
            msg: 'Brand length must be from 2 to 50 characters',
          },
        },
      },

      manufactureYear: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Manufacture year is required',
          },
          isInt: {
            msg: 'Manufacture year must be an integer',
          },
          min: {
            args: [2000],
            msg: 'Manufacture year must be at least 2000',
          },
          max: {
            args: [new Date().getFullYear()],
            msg: 'Manufacture year cannot be in the future',
          },
        },
      },

      ramSize: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'RAM size is required',
          },
          isInt: {
            msg: 'RAM size must be an integer',
          },
          min: {
            args: [1],
            msg: 'RAM size must be at least 1 GB',
          },
          max: {
            args: [64],
            msg: 'RAM size must be at most 64 GB',
          },
        },
      },

      processor: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Processor is required',
          },
          notEmpty: {
            msg: 'Processor cannot be empty',
          },
          len: {
            args: [2, 100],
            msg: 'Processor length must be from 2 to 100 characters',
          },
        },
      },

      screenSize: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: false,
        validate: {
          notNull: {
            msg: 'Screen size is required',
          },
          isDecimal: {
            msg: 'Screen size must be a decimal number',
          },
          min: {
            args: [4.0],
            msg: 'Screen size must be at least 4.0',
          },
          max: {
            args: [8.0],
            msg: 'Screen size must be at most 8.0',
          },
        },
      },

      hasNfc: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      color: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'black',
      },
    },
    {
      sequelize,
      modelName: 'Phone',
      tableName: 'Phones',
      underscored: true,
    }
  );

  return Phone;
};

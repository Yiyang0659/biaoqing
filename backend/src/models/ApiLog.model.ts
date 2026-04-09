import { DataTypes, Model, Optional } from 'sequelize'
import sequelize from '../config/database'

// API日志属性接口
interface ApiLogAttributes {
  id: string
  userId?: string
  endpoint: string
  method: string
  statusCode: number
  responseTime: number
  userAgent?: string
  ipAddress?: string
  requestBody?: object
  responseBody?: object
  errorMessage?: string
  createdAt: Date
}

// 创建时的可选属性
interface ApiLogCreationAttributes extends Optional<ApiLogAttributes, 'id' | 'userId' | 'userAgent' | 'ipAddress' | 'requestBody' | 'responseBody' | 'errorMessage' | 'createdAt'> {}

// API日志模型类
class ApiLog extends Model<ApiLogAttributes, ApiLogCreationAttributes> implements ApiLogAttributes {
  public id!: string
  public userId?: string
  public endpoint!: string
  public method!: string
  public statusCode!: number
  public responseTime!: number
  public userAgent?: string
  public ipAddress?: string
  public requestBody?: object
  public responseBody?: object
  public errorMessage?: string
  public createdAt!: Date

  // 关联关系
  public readonly user?: any
}

// 初始化模型
ApiLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },
    endpoint: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    method: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['GET', 'POST', 'PUT', 'DELETE', 'PATCH']],
        notEmpty: true,
      },
    },
    statusCode: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 100,
        max: 599,
      },
    },
    responseTime: {
      type: DataTypes.INTEGER, // 毫秒
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    userAgent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        isIP: true,
      },
    },
    requestBody: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    responseBody: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    errorMessage: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'ApiLog',
    tableName: 'api_logs',
    timestamps: false, // 只有createdAt，没有updatedAt
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['endpoint'],
      },
      {
        fields: ['method'],
      },
      {
        fields: ['statusCode'],
      },
      {
        fields: ['createdAt'],
      },
      {
        fields: ['responseTime'],
      },
    ],
  }
)

export default ApiLog
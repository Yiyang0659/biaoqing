import { DataTypes, Model, Optional } from 'sequelize'
import sequelize from '../config/database'

// 表情包属性接口
interface MemeAttributes {
  id: string
  userId: string
  title: string
  description?: string
  imageUrl: string
  templateType: string
  tags?: string[]
  likes: number
  downloads: number
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

// 创建时的可选属性
interface MemeCreationAttributes extends Optional<MemeAttributes, 'id' | 'description' | 'tags' | 'likes' | 'downloads' | 'isPublic' | 'createdAt' | 'updatedAt'> {}

// 表情包模型类
class Meme extends Model<MemeAttributes, MemeCreationAttributes> implements MemeAttributes {
  public id!: string
  public userId!: string
  public title!: string
  public description?: string
  public imageUrl!: string
  public templateType!: string
  public tags?: string[]
  public likes!: number
  public downloads!: number
  public isPublic!: boolean
  public createdAt!: Date
  public updatedAt!: Date

  // 关联关系
  public readonly user?: any
}

// 初始化模型
Meme.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [1, 100],
        notEmpty: true,
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isUrl: true,
        notEmpty: true,
      },
    },
    templateType: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['text', 'image', 'video', 'gif', 'custom']],
        notEmpty: true,
      },
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
      validate: {
        isValidTags(value: string[] | null) {
          if (!value) return // 允许null或undefined

          if (value.length > 10) {
            throw new Error('最多只能有10个标签')
          }

          value.forEach(tag => {
            if (tag.length > 20) {
              throw new Error('标签长度不能超过20个字符')
            }
          })
        },
      },
    },
    likes: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    downloads: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: 'Meme',
    tableName: 'memes',
    timestamps: true,
    indexes: [
      {
        fields: ['userId'],
      },
      {
        fields: ['templateType'],
      },
      {
        fields: ['tags'],
        using: 'gin',
      },
      {
        fields: ['createdAt'],
      },
      {
        fields: ['likes'],
      },
    ],
  }
)

export default Meme
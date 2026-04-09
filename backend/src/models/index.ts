import User from './User.model'
import Meme from './Meme.model'
import ApiLog from './ApiLog.model'

// 建立关联关系
User.hasMany(Meme, {
  foreignKey: 'userId',
  as: 'memes',
})

Meme.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
})

User.hasMany(ApiLog, {
  foreignKey: 'userId',
  as: 'apiLogs',
})

ApiLog.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
})

export { User, Meme, ApiLog }
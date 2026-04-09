// backend/src/config/database.ts
import { Sequelize } from 'sequelize'
import dotenv from 'dotenv'

dotenv.config()

const sequelize = new Sequelize(process.env.DATABASE_URL!, {
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  dialectOptions: {
    ssl: process.env.NODE_ENV === 'production' ? {
      require: true,
      rejectUnauthorized: false
    } : false
  }
})

export const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate()
    console.log('✅ Database connected successfully')

    // Sync models in development
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true })
      console.log('✅ Database synced')
    }
  } catch (error) {
    console.error('❌ Database connection error:', error)
    process.exit(1)
  }
}

export default sequelize
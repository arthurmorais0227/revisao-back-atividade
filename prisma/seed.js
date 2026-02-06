import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.deleteMany();

    await prisma.food.createMany({
        data: [
            {
                name: 'Hambúrguer Artesanal',
                description: 'Hambúrguer de carne bovina 180g com queijo e pão brioche',
                price: 29.9,
                category: 'Lanche',
                available: true,
            },
            {
                name: 'Pizza Margherita',
                description: 'Pizza com molho de tomate, muçarela e manjericão',
                price: 45.0,
                category: 'Pizza',
                available: true,
            },
            {
                name: 'Lasanha à Bolonhesa',
                description: 'Lasanha tradicional com molho bolonhesa e queijo',
                price: 38.5,
                category: 'Prato Principal',
                available: true,
            },
            {
                name: 'Salada Caesar',
                description: 'Alface, frango grelhado, croutons e molho caesar',
                price: 24.0,
                category: 'Salada',
                available: true,
            },
            {
                name: 'Brownie com Sorvete',
                description: 'Brownie de chocolate servido com sorvete de creme',
                price: 18.75,
                category: 'Sobremesa',
                available: false,
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

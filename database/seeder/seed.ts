import bcrypt from "bcryptjs";
import { PrismaClient } from "../lib/generated/prisma";

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding roles...');

    const roles = [
        { role_name: 'admin' },
        { role_name: 'staff' },
        { role_name: 'dosen' },
        { role_name: 'mahasiswa' },
    ];

    for (const role of roles) {
        await prisma.role.upsert({
            where: { role_name: role.role_name },
            update: {},
            create: role,
        });
    }

    console.log('Roles seeded.');

    console.log('Seeding users...');

    // Ambil roles dari database
    const adminRole = await prisma.role.findUnique({ where: { role_name: 'admin' } });
    const mahasiswaRole = await prisma.role.findUnique({ where: { role_name: 'mahasiswa' } });


    const users = [
        {
            email: 'admin@gmail.com',
            full_name: 'Admin',
            role_id: adminRole!.id_role,
            avatar: 'avatar/default-avatar.png',
        },
        {
            email: 'mhs@gmail.com',
            full_name: 'Mahasiswa 1',
            role_id: mahasiswaRole!.id_role,
            avatar: 'avatar/default-avatar.png',
        },
    ];
    console.log(users);

    for (const user of users) {
        const hashed = await bcrypt.hash("password", 10);
        await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: { ...user, password: hashed },
        });
        console.log(hashed);
        
    }

    console.log('Users seeded.');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

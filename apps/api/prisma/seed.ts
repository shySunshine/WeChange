import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.user.findUnique({ where: { email: 'seed@wechange.app' } });
  if (existing) {
    console.log('Seed user already exists, skipping.');
    return;
  }

  await prisma.user.create({
    data: {
      email: 'seed@wechange.app',
      username: 'seeduser',
      password: 'not-a-real-hash',
      displayName: 'Seed User',
    },
  });
  console.log('Seed user created (id=1).');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

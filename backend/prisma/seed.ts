import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@rentacar.rs' },
    update: {},
    create: {
      name: 'Admin Sistem',
      email: 'admin@rentacar.rs',
      passwordHash: adminPassword,
      role: 'ADMIN',
      phone: '+38160111222',
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'marko@gmail.com' },
    update: {},
    create: {
      name: 'Marko Petrović',
      email: 'marko@gmail.com',
      passwordHash: userPassword,
      role: 'CUSTOMER',
      phone: '+38164333444',
    },
  });

  const suv = await prisma.category.upsert({
    where: { name: 'SUV' },
    update: {},
    create: { name: 'SUV', description: 'Prostrana terenska i porodična vozila' },
  });

  const sedan = await prisma.category.upsert({
    where: { name: 'Limuzina' },
    update: {},
    create: { name: 'Limuzina', description: 'Udobna vozila za duža putovanja' },
  });

  const hatchback = await prisma.category.upsert({
    where: { name: 'Gradski' },
    update: {},
    create: { name: 'Gradski', description: 'Kompaktna i ekonomična vozila' },
  });

  const v1 = await prisma.vehicle.upsert({
    where: { licensePlate: 'BG-123-AA' },
    update: {},
    create: {
      categoryId: suv.id,
      brand: 'Volkswagen',
      model: 'Tiguan',
      year: 2023,
      licensePlate: 'BG-123-AA',
      seats: 5,
      transmission: 'AUTOMATIC',
      fuelType: 'DIESEL',
      pricePerDay: 65,
      imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80',
    },
  });

  const v2 = await prisma.vehicle.upsert({
    where: { licensePlate: 'BG-456-BB' },
    update: {},
    create: {
      categoryId: sedan.id,
      brand: 'Škoda',
      model: 'Octavia',
      year: 2022,
      licensePlate: 'BG-456-BB',
      seats: 5,
      transmission: 'AUTOMATIC',
      fuelType: 'DIESEL',
      pricePerDay: 48,
      imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    },
  });

  const v3 = await prisma.vehicle.upsert({
    where: { licensePlate: 'NS-789-CC' },
    update: {},
    create: {
      categoryId: hatchback.id,
      brand: 'Renault',
      model: 'Clio',
      year: 2021,
      licensePlate: 'NS-789-CC',
      seats: 5,
      transmission: 'MANUAL',
      fuelType: 'PETROL',
      pricePerDay: 30,
      imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
    },
  });

  await prisma.reservation.create({
    data: {
      userId: customer.id,
      vehicleId: v1.id,
      startDate: new Date('2026-12-20'),
      endDate: new Date('2026-12-23'),
      totalPrice: 195,
      status: 'APPROVED',
    },
  });

  await prisma.review.create({
    data: {
      userId: customer.id,
      vehicleId: v1.id,
      rating: 5,
      comment: 'Odličan auto, čist i veoma udoban za put.',
    },
  });

  console.log({ admin, customer, v1, v2, v3 });
}

main()
  .catch((e) => {
    console.error(e);
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
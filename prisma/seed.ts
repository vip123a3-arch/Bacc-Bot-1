// سكربت بيانات تجريبية (اختياري) — شغله بـ: npm run db:seed
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("✅ قاعدة البيانات جاهزة. سجّل حساب جديد من صفحة /register للبدء.");
  console.log("👑 لو استخدمت نفس الرقم التعريفي الموجود في ADMIN_ID هتاخد صلاحيات إدمن تلقائيًا.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

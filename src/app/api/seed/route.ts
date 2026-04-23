import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs, writeBatch, doc, deleteDoc } from 'firebase/firestore';

const outlets = [
  {
    name: 'SavorySpace - Bandra West',
    address: 'Linking Road, Bandra West, Mumbai, 400050',
    phone: '+91 98765 43210',
    rating: 4.9,
    reviews: 850,
    type: 'Authentic Indian • Fine Dining',
    deliveryTime: '25-35 min',
    distance: '2.4 km away',
    minOrder: 300,
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'SavorySpace - Connaught Place',
    address: 'Block A, Connaught Place, New Delhi, 110001',
    phone: '+91 11 2345 6789',
    rating: 4.8,
    reviews: 1200,
    type: 'North Indian • Mughlai',
    deliveryTime: '30-40 min',
    distance: '5.1 km away',
    minOrder: 400,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'SavorySpace - Indiranagar',
    address: '100 Feet Road, Indiranagar, Bengaluru, 560038',
    phone: '+91 80 9876 5432',
    rating: 4.7,
    reviews: 640,
    type: 'South Indian • Fusion',
    deliveryTime: '20-30 min',
    distance: '1.8 km away',
    minOrder: 200,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
  }
];

const menuItems = [
  {
    name: 'Paneer Butter Masala',
    description: 'Tender paneer cubes simmered in a rich, creamy tomato gravy.',
    price: 350,
    category: 'Main Course',
    image: '/images/paneer.png',
    isBestSeller: true,
  },
  {
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils in a rich and creamy butter sauce.',
    price: 280,
    category: 'Main Course',
    image: '/images/dal.png',
    isBestSeller: true,
  },
  {
    name: 'Garlic Naan',
    description: 'Soft, fluffy Indian flatbread topped with garlic and butter.',
    price: 80,
    category: 'Breads',
    image: '/images/naan.png',
    isBestSeller: true,
  },
  {
    name: 'Samosa Chaat',
    description: 'Crushed samosas topped with yogurt, chutneys, and spices.',
    price: 150,
    category: 'Starters',
    image: '/images/samosa.png',
    isBestSeller: false,
  },
  {
    name: 'Veg Dum Biryani',
    description: 'Aromatic basmati rice cooked with mixed vegetables and whole spices.',
    price: 320,
    category: 'Main Course',
    image: '/images/biryani.png',
    isBestSeller: true,
  },
  {
    name: 'Masala Chai',
    description: 'Traditional Indian tea brewed with aromatic spices and herbs.',
    price: 60,
    category: 'Beverages',
    image: '/images/chai.png',
    isBestSeller: false,
  },
  {
    name: 'Mango Lassi',
    description: 'Sweet and creamy yogurt-based drink flavored with ripe mangoes.',
    price: 120,
    category: 'Beverages',
    image: '/images/lassi.png',
    isBestSeller: false,
  },
  {
    name: 'Gulab Jamun',
    description: 'Deep-fried milk dumplings soaked in cardamom-flavored sugar syrup.',
    price: 140,
    category: 'Desserts',
    image: '/images/jamun.png',
    isBestSeller: true,
  }
];

export async function GET() {
  try {
    const outletsRef = collection(db, 'outlets');
    const menuRef = collection(db, 'menuItems');

    // 1. Delete existing data
    const oldOutlets = await getDocs(outletsRef);
    for (const doc of oldOutlets.docs) {
      await deleteDoc(doc.ref);
    }
    
    const oldMenu = await getDocs(menuRef);
    for (const doc of oldMenu.docs) {
      await deleteDoc(doc.ref);
    }

    // 2. Seed new data
    const batch = writeBatch(db);

    outlets.forEach((outlet) => {
      const docRef = doc(outletsRef);
      batch.set(docRef, outlet);
    });

    menuItems.forEach((item) => {
      const docRef = doc(menuRef);
      batch.set(docRef, item);
    });

    await batch.commit();

    return NextResponse.json({ message: 'Database re-seeded successfully with Indian Theme!' });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}

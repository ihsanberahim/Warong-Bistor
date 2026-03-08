export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  image?: string;
  unit?: string;
}

export const MENU_DATA: MenuItem[] = [
  // BUBUR & SUP
  { id: 'b1', name: 'Bubur Lambuk Daging', price: 6, category: 'Bubur & Sup', unit: 'bekas' },
  { id: 's1', name: 'Sup Tulang', price: 10, category: 'Bubur & Sup' },
  
  // NASI & SET
  { id: 'n1', name: 'Nasi Kerabu Bunga Telang + Ayam Percik Kelantan', price: 9, category: 'Nasi & Set' },
  { id: 'n2', name: 'Set Ayam Percik Kelantan', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n3', name: 'Set Daging Goreng Kunyit', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n4', name: 'Set Daging Sup Ala Siam', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n5', name: 'Set Daging Gulai Kawah', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n6', name: 'Set Daging Hitam Manis', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n7', name: 'Set Daging Lemak N9', price: 6, category: 'Nasi & Set', unit: 'set' },
  { id: 'n8', name: 'Nasi Kenduri Basmathi (Tomato/Minyak)', price: 10, category: 'Nasi & Set', unit: 'pack' },
  { id: 'n9', name: 'Set Nasi Padang Special', price: 12, category: 'Nasi & Set', unit: 'set' },
  { id: 'n10', name: 'Nasi Keli Penyet Surabaya', price: 10, category: 'Nasi & Set' },
  { id: 'n11', name: 'Nasi Ayam Penyet Surabaya', price: 10, category: 'Nasi & Set' },
  { id: 'n12', name: 'Nasi Ayam Penyet Kriuk2 Quarter', price: 12, category: 'Nasi & Set' },
  
  // LAUK PAUK - AYAM
  { id: 'a1', name: 'Ayam Goreng Berempah', price: 5, category: 'Lauk - Ayam' },
  { id: 'a2', name: 'Ayam Merah Kenduri', price: 5, category: 'Lauk - Ayam' },
  { id: 'a3', name: 'Ayam Cili Serai', price: 5, category: 'Lauk - Ayam' },
  { id: 'a4', name: 'Ayam Bakar & Air Asam', price: 5, category: 'Lauk - Ayam' },
  { id: 'a5', name: 'Ayam Gulai Padang', price: 5, category: 'Lauk - Ayam' },
  { id: 'a6', name: 'Ayam Kicap Berkuah', price: 5, category: 'Lauk - Ayam' },
  { id: 'a7', name: 'Ayam Percik Kelantan (Lauk)', price: 12, category: 'Lauk - Ayam', unit: 'bekas' },
  { id: 'a8', name: 'Ayam Goreng Kunyit (Lauk)', price: 12, category: 'Lauk - Ayam', unit: 'bekas' },
  { id: 'a9', name: 'Ayam Kari Kenduri (Lauk)', price: 12, category: 'Lauk - Ayam', unit: 'bekas' },

  // LAUK PAUK - DAGING
  { id: 'd1', name: 'Daging Lemak N9', price: 6, category: 'Lauk - Daging' },
  { id: 'd2', name: 'Daging Hitam Manis', price: 6, category: 'Lauk - Daging' },
  { id: 'd3', name: 'Daging Gulai Kawah', price: 6, category: 'Lauk - Daging' },
  { id: 'd4', name: 'Daging Goreng Kunyit', price: 6, category: 'Lauk - Daging' },
  { id: 'd5', name: 'Daging Sup Ala Siam', price: 6, category: 'Lauk - Daging' },

  // LAUK PAUK - IKAN
  { id: 'i1', name: 'Kembung Asam Pedas', price: 6, category: 'Lauk - Ikan' },
  { id: 'i2', name: 'Keli Balado', price: 6, category: 'Lauk - Ikan' },
  { id: 'i3', name: 'Cencaru Sumbat', price: 8, category: 'Lauk - Ikan' },
  { id: 'i4', name: 'Kembung Goreng', price: 6, category: 'Lauk - Ikan' },
  { id: 'i5', name: 'Siput Sedut Masak Lemak', price: 6, category: 'Lauk - Ikan' },

  // KUIH MUIH
  { id: 'k1', name: 'Ketayap', price: 1, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k2', name: 'Roti Sardin', price: 1, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k3', name: 'Lepat Pisang', price: 1, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k4', name: 'Crispy Currypuff', price: 1, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k5', name: 'Onde-onde Gula Melaka', price: 1, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k6', name: 'Seri Muka', price: 0.8, category: 'Kuih Muih', unit: 'pc' },
  { id: 'k7', name: 'Tepung Pelita', price: 1, category: 'Kuih Muih', unit: 'bekas' },
  { id: 'k8', name: 'Pudding Caramel', price: 3, category: 'Kuih Muih', unit: 'bekas' },

  // DESSERT
  { id: 'ds1', name: 'Mini Donut Gula', price: 5, category: 'Dessert', unit: '10pcs' },
  { id: 'ds2', name: 'Moist Choc Cake', price: 6.5, category: 'Dessert' },
  { id: 'ds3', name: 'Taufufah', price: 5, category: 'Dessert' },
  { id: 'ds4', name: 'Mini Kek Tapak Kuda Hazelnut', price: 13, category: 'Dessert' },
  
  // DRINKS
  { id: 'dr1', name: 'Lo Hon Ka @ Longan', price: 4, category: 'Drinks' },
  { id: 'dr2', name: 'Sirap Selasih', price: 3.5, category: 'Drinks' },
  { id: 'dr3', name: 'Lai Chi Kang', price: 4, category: 'Drinks' },
];

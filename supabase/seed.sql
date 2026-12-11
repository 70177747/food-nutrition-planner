-- NutriMate AI Seed Data (Pakistani & International Foods)
insert into public.food_items (name, calories, protein_g, carbs_g, fats_g, category) values
('Whole Wheat Chapati (60g)', 140, 4.5, 28, 1.5, 'pakistani'),
('Masoor Daal (1 Cup Cooked)', 230, 14, 38, 3, 'pakistani'),
('Chana Masala (1 Cup)', 280, 12, 42, 7, 'pakistani'),
('Chicken Biryani Light Oil (1 Plate)', 460, 28, 54, 14, 'pakistani'),
('Aloo Gobi Sabzi (1.5 Cups)', 220, 6, 32, 8, 'pakistani'),
('Plain Dahi / Yogurt (120g)', 75, 4.5, 6, 3.5, 'pakistani'),
('Greek Yogurt Parfait with Berries', 340, 24, 38, 9, 'international'),
('Grilled Chicken Quinoa Bowl', 520, 44, 46, 16, 'international')
on conflict do nothing;

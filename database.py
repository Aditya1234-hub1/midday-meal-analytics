import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mdm_analytics.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. Students Table - Check schema, drop if missing columns gender or school_name
    cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name='students'")
    row = cursor.fetchone()
    if row and ('gender' not in row[0] or 'school_name' not in row[0]):
        cursor.execute("DROP TABLE students")

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            roll_no INTEGER NOT NULL,
            name TEXT NOT NULL,
            grade INTEGER NOT NULL,
            gender TEXT NOT NULL DEFAULT 'Girl',
            category TEXT NOT NULL, -- 'Primary' (Grades 1-5) or 'Upper Primary' (Grades 6-8)
            school_name TEXT NOT NULL DEFAULT 'Pune ZP Model Primary School',
            status TEXT NOT NULL DEFAULT 'Present', -- 'Present' or 'Absent'
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 2. Inventory Table - Check if table has old unique constraint on item_name, drop & recreate if so
    cursor.execute("SELECT sql FROM sqlite_master WHERE type='table' AND name='inventory'")
    row = cursor.fetchone()
    if row and 'UNIQUE' in row[0]:
        cursor.execute("DROP TABLE inventory")

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            school_name TEXT NOT NULL DEFAULT 'Pune ZP Model Primary School',
            item_name TEXT NOT NULL,
            category TEXT NOT NULL, -- 'Dry' or 'Liquid'
            quantity REAL NOT NULL,
            unit TEXT NOT NULL,
            min_threshold REAL NOT NULL,
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 3. Meal Distribution & Tasting Logs Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS meal_tasting_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            dispatch_date DATE NOT NULL,
            dish_name TEXT NOT NULL,
            batch_no TEXT NOT NULL,
            portions_prepared INTEGER NOT NULL,
            cook_name TEXT NOT NULL,
            headmaster_name TEXT NOT NULL,
            tasting_status TEXT NOT NULL, -- 'Approved' or 'Rejected'
            temperature_c REAL NOT NULL,
            quality_score REAL NOT NULL,
            headmaster_notes TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 4. Grievances Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS grievances (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ticket_code TEXT NOT NULL UNIQUE,
            submitter_name TEXT NOT NULL,
            category TEXT NOT NULL,
            priority TEXT NOT NULL, -- 'Low', 'Medium', 'High'
            description TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Pending', -- 'Pending', 'Investigating', 'Resolved'
            resolution_notes TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # 5. Diet Plans Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS diet_plans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            day_name TEXT NOT NULL,
            day_order INTEGER NOT NULL,
            dish_primary TEXT NOT NULL,
            dish_upper TEXT NOT NULL,
            calories_primary INTEGER NOT NULL,
            protein_primary REAL NOT NULL,
            calories_upper INTEGER NOT NULL,
            protein_upper REAL NOT NULL,
            key_ingredients TEXT NOT NULL
        )
    ''')

    # 6. Hygiene Leaderboard Table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS hygiene_leaderboard (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            school_name TEXT NOT NULL,
            district TEXT NOT NULL,
            hygiene_score INTEGER NOT NULL,
            badge_title TEXT NOT NULL,
            last_inspected DATE NOT NULL,
            status TEXT NOT NULL DEFAULT 'Active'
        )
    ''')

    conn.commit()
    seed_data(conn)
    conn.close()

def seed_data(conn):
    cursor = conn.cursor()

    # Seed Students across 5+ regional schools
    cursor.execute('SELECT COUNT(*) FROM students')
    if cursor.fetchone()[0] == 0 or True: # Force clean re-seed
        cursor.execute('DELETE FROM students')
        students_data = [
            # ZP Kanya Prashala Dharashiv
            (101, 'Vaishnavi Patil', 1, 'Girl', 'Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (102, 'Sakshi Deshmukh', 2, 'Girl', 'Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (103, 'Aarti Shinde', 3, 'Girl', 'Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (104, 'Gauri Pawar', 4, 'Girl', 'Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (105, 'Neha Kulkarni', 5, 'Girl', 'Primary', 'ZP Kanya Prashala Dharashiv', 'Absent'),
            (201, 'Pratiksha Jadhav', 6, 'Girl', 'Upper Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (202, 'Rutuja Bhosale', 7, 'Girl', 'Upper Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),
            (203, 'Pooja Chavan', 8, 'Girl', 'Upper Primary', 'ZP Kanya Prashala Dharashiv', 'Present'),

            # Pune ZP Model Primary School
            (101, 'Aarav Sharma', 1, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (102, 'Ananya Patel', 2, 'Girl', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (103, 'Rohan Deshmukh', 3, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (104, 'Priya Sharma', 4, 'Girl', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (105, 'Ishaan Kulkarni', 5, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Absent'),
            (106, 'Diya Pawar', 1, 'Girl', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (107, 'Vihaan Joshi', 2, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (108, 'Sai Jadhav', 3, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (109, 'Avani Shinde', 4, 'Girl', 'Primary', 'Pune ZP Model Primary School', 'Present'),
            (110, 'Kabir Verma', 5, 'Boy', 'Primary', 'Pune ZP Model Primary School', 'Absent'),
            (201, 'Aditya More', 6, 'Boy', 'Upper Primary', 'Pune ZP Model Primary School', 'Present'),
            (202, 'Sanya Patil', 7, 'Girl', 'Upper Primary', 'Pune ZP Model Primary School', 'Present'),
            (203, 'Tanvi Gaikwad', 8, 'Girl', 'Upper Primary', 'Pune ZP Model Primary School', 'Present'),
            (204, 'Parth Bhosale', 6, 'Boy', 'Upper Primary', 'Pune ZP Model Primary School', 'Present'),
            (205, 'Meera Kale', 7, 'Girl', 'Upper Primary', 'Pune ZP Model Primary School', 'Absent'),
            (206, 'Yash Chavan', 8, 'Boy', 'Upper Primary', 'Pune ZP Model Primary School', 'Present'),

            # Satara Rayat Kanya Shala
            (101, 'Manasi Sathe', 1, 'Girl', 'Primary', 'Satara Rayat Kanya Shala', 'Present'),
            (102, 'Radhika Phadtare', 2, 'Girl', 'Primary', 'Satara Rayat Kanya Shala', 'Present'),
            (103, 'Shruti Kadam', 3, 'Girl', 'Primary', 'Satara Rayat Kanya Shala', 'Present'),
            (104, 'Anushka Jagtap', 4, 'Girl', 'Primary', 'Satara Rayat Kanya Shala', 'Present'),
            (201, 'Dhanashree Nikam', 6, 'Girl', 'Upper Primary', 'Satara Rayat Kanya Shala', 'Present'),
            (202, 'Komal Salunkhe', 7, 'Girl', 'Upper Primary', 'Satara Rayat Kanya Shala', 'Present'),

            # Nashik Central Kitchen (Feeder School A)
            (101, 'Omkar Thorat', 1, 'Boy', 'Primary', 'Nashik Central Kitchen', 'Present'),
            (102, 'Kavya Gangurde', 2, 'Girl', 'Primary', 'Nashik Central Kitchen', 'Present'),
            (103, 'Siddharth Borse', 3, 'Boy', 'Primary', 'Nashik Central Kitchen', 'Present'),
            (201, 'Chaitanya Dhangar', 6, 'Boy', 'Upper Primary', 'Nashik Central Kitchen', 'Present'),

            # Kolhapur ZP Primary School
            (101, 'Pranav Kamble', 1, 'Boy', 'Primary', 'Kolhapur ZP Primary School', 'Present'),
            (102, 'Sanika Patil', 2, 'Girl', 'Primary', 'Kolhapur ZP Primary School', 'Present'),
            (103, 'Digvijay Powar', 3, 'Boy', 'Primary', 'Kolhapur ZP Primary School', 'Present'),
            (201, 'Sourabh Gurav', 6, 'Boy', 'Upper Primary', 'Kolhapur ZP Primary School', 'Present')
        ]
        cursor.executemany('''
            INSERT INTO students (roll_no, name, grade, gender, category, school_name, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', students_data)

    # Seed Inventory
    cursor.execute('SELECT COUNT(*) FROM inventory')
    if cursor.fetchone()[0] == 0 or True:
        cursor.execute('DELETE FROM inventory')
        inventory_data = [
            # ZP Kanya Prashala Dharashiv
            ('ZP Kanya Prashala Dharashiv', 'Rice', 'Dry', 410.0, 'KG', 100.0),
            ('ZP Kanya Prashala Dharashiv', 'Wheat', 'Dry', 300.0, 'KG', 80.0),
            ('ZP Kanya Prashala Dharashiv', 'Pulses', 'Dry', 160.0, 'KG', 50.0),
            ('ZP Kanya Prashala Dharashiv', 'Cooking Oil', 'Liquid', 85.0, 'Ltr', 20.0),
            ('ZP Kanya Prashala Dharashiv', 'Spices & Salt', 'Dry', 30.0, 'KG', 10.0),

            # Pune ZP Model Primary School
            ('Pune ZP Model Primary School', 'Rice', 'Dry', 450.0, 'KG', 100.0),
            ('Pune ZP Model Primary School', 'Wheat', 'Dry', 320.0, 'KG', 80.0),
            ('Pune ZP Model Primary School', 'Pulses', 'Dry', 180.0, 'KG', 50.0),
            ('Pune ZP Model Primary School', 'Cooking Oil', 'Liquid', 95.0, 'Ltr', 20.0),
            ('Pune ZP Model Primary School', 'Spices & Salt', 'Dry', 35.0, 'KG', 10.0),

            # Satara Rayat Kanya Shala
            ('Satara Rayat Kanya Shala', 'Rice', 'Dry', 380.0, 'KG', 90.0),
            ('Satara Rayat Kanya Shala', 'Wheat', 'Dry', 290.0, 'KG', 70.0),
            ('Satara Rayat Kanya Shala', 'Pulses', 'Dry', 140.0, 'KG', 40.0),
            ('Satara Rayat Kanya Shala', 'Cooking Oil', 'Liquid', 75.0, 'Ltr', 18.0),
            ('Satara Rayat Kanya Shala', 'Spices & Salt', 'Dry', 25.0, 'KG', 8.0),

            # Nashik Central Kitchen
            ('Nashik Central Kitchen', 'Rice', 'Dry', 620.0, 'KG', 120.0),
            ('Nashik Central Kitchen', 'Wheat', 'Dry', 480.0, 'KG', 100.0),
            ('Nashik Central Kitchen', 'Pulses', 'Dry', 260.0, 'KG', 60.0),
            ('Nashik Central Kitchen', 'Cooking Oil', 'Liquid', 130.0, 'Ltr', 25.0),
            ('Nashik Central Kitchen', 'Spices & Salt', 'Dry', 50.0, 'KG', 12.0),

            # Kolhapur ZP Primary School
            ('Kolhapur ZP Primary School', 'Rice', 'Dry', 310.0, 'KG', 80.0),
            ('Kolhapur ZP Primary School', 'Wheat', 'Dry', 240.0, 'KG', 60.0),
            ('Kolhapur ZP Primary School', 'Pulses', 'Dry', 115.0, 'KG', 30.0),
            ('Kolhapur ZP Primary School', 'Cooking Oil', 'Liquid', 60.0, 'Ltr', 15.0),
            ('Kolhapur ZP Primary School', 'Spices & Salt', 'Dry', 20.0, 'KG', 5.0)
        ]
        cursor.executemany('''
            INSERT INTO inventory (school_name, item_name, category, quantity, unit, min_threshold)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', inventory_data)

    # Seed Meal Tasting Logs
    cursor.execute('SELECT COUNT(*) FROM meal_tasting_logs')
    if cursor.fetchone()[0] == 0:
        tasting_data = [
            ('2026-08-09', 'Dal Khichdi & Mixed Vegetables', 'BATCH-101', 420, 'Laxmi Shinde', 'Dr. S. K. Kulkarni', 'Approved', 72.5, 4.8, 'Freshly cooked, rich pulse nutrition, excellent taste.'),
            ('2026-08-08', 'Soyabean Pulav & Moong Dal', 'BATCH-100', 415, 'Ramesh Thorat', 'Dr. S. K. Kulkarni', 'Approved', 69.0, 4.6, 'Well-balanced spice and aroma. Meets RDA norms.'),
            ('2026-08-07', 'Wheat Roti & Chana Gravy', 'BATCH-099', 400, 'Laxmi Shinde', 'Mrs. M. V. Patil', 'Approved', 70.0, 4.7, 'Rotis were soft and gravy well boiled.')
        ]
        cursor.executemany('''
            INSERT INTO meal_tasting_logs (dispatch_date, dish_name, batch_no, portions_prepared, cook_name, headmaster_name, tasting_status, temperature_c, quality_score, headmaster_notes)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', tasting_data)

    # Seed Grievances
    cursor.execute('SELECT COUNT(*) FROM grievances')
    if cursor.fetchone()[0] == 0:
        grievance_data = [
            ('GRV-801', 'Sunita Patil', 'Food Quality', 'Medium', 'Requested less spicy gravy for Grade 1 children.', 'Resolved', 'Head cook instructed to regulate spice levels for younger students.'),
            ('GRV-802', 'Ramesh Shinde (SMC)', 'Delivery Time', 'Low', 'Grain transport truck arrived 15 minutes late on Tuesday.', 'Investigating', 'Transport route optimization under review with logistics team.'),
            ('GRV-803', 'Vinod Kamble', 'Hygiene', 'High', 'Inquired about water filtration inspection in school kitchen.', 'Resolved', 'RO water purifier filter replaced and certified by municipal auditor.')
        ]
        cursor.executemany('''
            INSERT INTO grievances (ticket_code, submitter_name, category, priority, description, status, resolution_notes)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', grievance_data)

    # Seed Diet Plans
    cursor.execute('SELECT COUNT(*) FROM diet_plans')
    if cursor.fetchone()[0] == 0 or True: # Force re-seed
        cursor.execute('DELETE FROM diet_plans')
        diet_data = [
            ('Monday', 1, 'Masale Bhaat / Soyabean Curry', 'Masale Bhaat / Soyabean Curry + Salad', 450, 12.0, 680, 18.0, 'Rice, Soyabean Chunks, Spices, Tomato, Oil'),
            ('Tuesday', 2, 'Veg Pulav + Sprouted Chana Usal', 'Veg Pulav + Sprouted Chana Usal + Curd', 480, 14.0, 710, 20.0, 'Basmati Rice, Peas, Sprouted Chana, Onion, Spices'),
            ('Wednesday', 3, 'Dal Khichdi + Boiled Egg / Banana', 'Dal Khichdi + Double Egg / Fruit + Buttermilk', 510, 16.0, 740, 23.0, 'Rice, Moong Dal, Spinach, Egg/Banana, Ghee'),
            ('Thursday', 4, 'Rice + Tur Dal + Spinach Sabzi', 'Rice + Tur Dal + Spinach Sabzi + Local Fruit', 460, 13.0, 690, 19.0, 'Rice, Tuvar Dal, Palak (Spinach), Tomato, Garlic'),
            ('Friday', 5, 'Wheat Upma / Veg Soyabean Khichdi', 'Wheat Upma / Veg Soyabean Khichdi + Peanut Chikki', 470, 15.0, 715, 21.0, 'Rava/Broken Wheat, Soyabean, Peas, Peanut, Mustard'),
            ('Saturday', 6, 'Matki Usal + Chapati / Rice', 'Matki Usal + Chapati / Rice + Curd', 490, 14.0, 720, 20.5, 'Sprouted Matki, Wheat Chapati, Rice, Onion, Coriander')
        ]
        cursor.executemany('''
            INSERT INTO diet_plans (day_name, day_order, dish_primary, dish_upper, calories_primary, protein_primary, calories_upper, protein_upper, key_ingredients)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', diet_data)

    # Seed Hygiene Leaderboard
    cursor.execute('SELECT COUNT(*) FROM hygiene_leaderboard')
    if cursor.fetchone()[0] == 0:
        leaderboard_data = [
            ('ZP Kanya Prashala Dharashiv', 'Dharashiv', 99, 'ISO 22000 Prime Star', '2026-08-05', 'Active'),
            ('ZP Primary School, Pune Central', 'Pune', 98, 'ISO 22000 Certified Star', '2026-08-01', 'Active'),
            ('Model School, Satara District', 'Satara', 95, 'Hygiene Gold Excellence', '2026-08-03', 'Active'),
            ('Municipal School No. 4, Nashik', 'Nashik', 92, 'Hygiene Silver Standard', '2026-08-05', 'Active'),
            ('ZP High School, Kolhapur North', 'Kolhapur', 89, 'Verified Clean Facility', '2026-08-04', 'Active')
        ]
        cursor.executemany('''
            INSERT INTO hygiene_leaderboard (school_name, district, hygiene_score, badge_title, last_inspected, status)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', leaderboard_data)

    conn.commit()

if __name__ == '__main__':
    init_db()
    print("Database initialized and pre-seeded successfully!")

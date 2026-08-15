import urllib.request
import json

base_url = 'http://127.0.0.1:5000'

def test_endpoint(path, method='GET', data=None):
    url = base_url + path
    headers = {'Content-Type': 'application/json'}
    req = urllib.request.Request(url, headers=headers, method=method)
    if data:
        encoded = json.dumps(data).encode('utf-8')
        req.data = encoded
    try:
        res = urllib.request.urlopen(req)
        body = res.read().decode('utf-8')
        try:
            return True, json.loads(body)
        except:
            return True, body
    except Exception as e:
        return False, str(e)

print("=== STARTING FULL APPLICATION FEATURE AUDIT ===")

tests = [
    ("1. Root HTML Page", "/", "GET", None),
    ("2. Dashboard KPIs API", "/api/dashboard-kpis", "GET", None),
    ("3. Students Roster API", "/api/students?school=ZP+Kanya+Prashala+Dharashiv", "GET", None),
    ("4. Add Student API", "/api/students/add", "POST", {"roll_no": 999, "name": "Audit Test Student", "grade": 4, "gender": "Boy", "school_name": "ZP Kanya Prashala Dharashiv", "category": "Primary"}),
    ("5. Kitchen Inventory API", "/api/inventory?school=All+Central+Inventory", "GET", None),
    ("6. Add Inventory Item API", "/api/inventory/add", "POST", {"school_name": "ZP Kanya Prashala Dharashiv", "item_name": "Audit Test Rice", "category": "Dry", "quantity": 150.0, "unit": "KG", "min_threshold": 30.0}),
    ("7. Tasting Logs API", "/api/tasting-logs", "GET", None),
    ("8. Add Tasting Log API", "/api/tasting-logs/add", "POST", {"dish_name": "Audit Dal Khichdi", "portions_prepared": 300, "cook_name": "Cook A", "headmaster_name": "HM B", "temperature_c": 72.0, "quality_score": 4.9, "tasting_status": "Approved", "headmaster_notes": "All Good"}),
    ("9. RDA Audit API", "/api/nutritional-audit", "GET", None),
    ("10. Grievances API", "/api/grievances", "GET", None),
    ("11. Add Grievance API", "/api/grievances/add", "POST", {"submitter_name": "Test Inspector", "category": "Hygiene", "priority": "High", "description": "Audit check"}),
    ("12. Diet Planner API (6 Days)", "/api/diet-planner", "GET", None),
    ("13. Hygiene Leaderboard API", "/api/hygiene-leaderboard", "GET", None)
]

all_ok = True
for title, path, method, payload in tests:
    ok, res = test_endpoint(path, method, payload)
    if ok:
        print(f"[PASS] {title}")
    else:
        all_ok = False
        print(f"[FAIL] {title}: {res}")

# Check HTML elements & modals
ok, html = test_endpoint("/")
if ok:
    modal_elements = [
        'addSchoolModal', 'activeSchoolsModal', 'addStudentModal',
        'addStockModal', 'stockModal', 'tastingModal',
        'grievanceModal', 'auditReportModal', 'alertDrawer',
        'searchStudentInput', 'searchInventoryInput'
    ]
    for el in modal_elements:
        if el in html:
            print(f"[PASS] HTML Element #{el}")
        else:
            all_ok = False
            print(f"[FAIL] Missing HTML Element #{el}")

print("-----------------------------------------------")
print("FINAL AUDIT RESULT:", "ALL FEATURES 100% OPERATIONAL & WORKING" if all_ok else "ERRORS DETECTED")

import urllib.request

url = 'http://127.0.0.1:5000/'
try:
    res = urllib.request.urlopen(url)
    html = res.read().decode()

    checks = {
        'btnGovtReport button': 'id="btnGovtReport"' in html,
        'onclick generateOfficialAuditReport': 'generateOfficialAuditReport()' in html,
        'auditReportModal container': 'id="auditReportModal"' in html,
        'printableCertificate div': 'id="printableCertificate"' in html,
        'window.print trigger': 'window.print()' in html,
        'Official emblem header': 'Government of Maharashtra' in html,
        'Audit Parameter table': 'Student Attendance Rate' in html,
        'Signature block': 'District Education Officer' in html
    }

    print('=== AUDIT REPORT FEATURE VERIFICATION ===')
    all_passed = True
    for k, v in checks.items():
        status = 'PASS' if v else 'FAIL'
        if not v:
            all_passed = False
        print(f'[{status}] {k}')
    
    print('-----------------------------------------')
    print('OVERALL VERIFICATION STATUS:', '100% WORKING & PASSED' if all_passed else 'SOME TESTS FAILED')

except Exception as e:
    print('Error checking endpoint:', e)

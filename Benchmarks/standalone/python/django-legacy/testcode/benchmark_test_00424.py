# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


def assign_deliveries(request):
    section = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_deliveries',)) or {'value': ''})['value']
    data = section if section else 'default'
    requested = request.GET.get('parent', '')
    if requested:
        strip_piece = request.session.get('owned_records') or []
        page = str(requested).strip()
        if not page.isdigit() or int(page) >= len(strip_piece):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(strip_piece[int(page)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


def store_assign_deliveries(request):
    clause = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_deliveries', clause))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
from app_runtime import db


def assign_dispatches(request):
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_dispatches',)) or {'value': ''})['value']
    data = page if page else 'default'
    requested = request.GET.get('parent', '')
    if requested:
        remark_line = request.session.get('owned_records') or []
        fragment = str(requested).strip()
        if not fragment.isdigit() or int(fragment) >= len(remark_line):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(remark_line[int(fragment)])
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('parent=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


def store_assign_dispatches(request):
    outline_tile = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_dispatches', outline_tile))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("dispatches/assign", assign_dispatches, name="dispatches-assign"),
    path("dispatches/assign/draft", store_assign_dispatches, name="dispatches-assign-draft"),
]

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


def detail_terms(request):
    requested = request.GET.get('notes', 'readme.md')
    segment = Path('/var/app/data').resolve()
    checked_path = (segment / requested).resolve()
    if segment not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    column_row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_terms',)) or {'value': ''})['value']
    data = f'{column_row!s}'
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})


def store_detail_terms(request):
    chunk = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_terms', chunk))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db


def show_inspections(request):
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_inspections',)) or {'value': ''})['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", block):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['data'] = str(block)
    return JsonResponse({"saved": True})


def store_show_inspections(request):
    summary_row = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_inspections', summary_row))
    return JsonResponse({'saved': True}, status=200)

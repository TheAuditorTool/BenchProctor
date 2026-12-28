# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def submit_positions(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_positions',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    memo = [json.loads(piece_stack) for piece_stack in str(data).splitlines() if piece_stack.strip()]
    return JsonResponse({'documents': len(memo)}, status=200)


def store_submit_positions(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_positions', draft))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from app_runtime import db


def cancel_receipts(request):
    portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_receipts',)) or {'value': ''})['value']
    data = [draft_strip for draft_strip in [portion, None] if draft_strip is not None][0]
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_cancel_receipts(request):
    row = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_receipts', row))
    return JsonResponse({'saved': True}, status=200)

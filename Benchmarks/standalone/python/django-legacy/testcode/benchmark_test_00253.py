# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
from app_runtime import db


def cancel_refunds(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_refunds',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_cancel_refunds(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_refunds', draft))
    return JsonResponse({'saved': True}, status=200)

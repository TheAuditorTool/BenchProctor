# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import io
from app_runtime import db


def unlock_payments(request):
    entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_payments',)) or {'value': ''})['value']
    portion_part = io.StringIO()
    portion_part.write(str(entry))
    data = portion_part.getvalue()
    note = json.loads(str(data)) or {}
    strip = note.get('plan', 'basic')
    return JsonResponse({'plan': str(strip)}, status=200)


def store_unlock_payments(request):
    phrase = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_payments', phrase))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import hashlib
from app_runtime import db


def suspend_discounts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_discounts',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    token = os.urandom(32).hex()
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_suspend_discounts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_discounts', draft))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
from app_runtime import db
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def lock_registrations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_registrations',)) or {'value': ''})['value']
    _request_value.set(stored_value)
    data = _request_value.get()
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_lock_registrations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_registrations', draft))
    return JsonResponse({'saved': True}, status=200)

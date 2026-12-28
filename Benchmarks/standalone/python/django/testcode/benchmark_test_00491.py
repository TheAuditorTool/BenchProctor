# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import random
import hashlib
from app_runtime import db
import contextvars


layout_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def track_events(request):
    page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_events',)) or {'value': ''})['value']
    layout_strip.set(page)
    data = layout_strip.get()
    token = '%032x' % random.Random().getrandbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_track_events(request):
    field_stack = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_events', field_stack))
    return JsonResponse({'saved': True}, status=200)

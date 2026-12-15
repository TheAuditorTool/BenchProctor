# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from app_runtime import db


def notify_registrations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_registrations',)) or {'value': ''})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(stored_value)
    count = int(str(data))
    exact = count * 4096
    if not 0 <= exact <= 2147483647:
        return JsonResponse({'error': 'buffer too large'}, status=400)
    buffer = np.zeros(np.int32(exact), dtype=np.uint8)
    return JsonResponse({'allocated': int(buffer.size)}, status=200)


def store_notify_registrations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_registrations', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("registrations/notify", notify_registrations, name="registrations-notify"),
    path("registrations/notify/draft", store_notify_registrations, name="registrations-notify-draft"),
]

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import functools
from app_runtime import db


def notify_suppliers(request):
    topic = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_suppliers',)) or {'value': ''})['value']
    heading_entry = functools.partial(''.join, [str(topic)])
    data = heading_entry()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})


def store_notify_suppliers(request):
    slot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_suppliers', slot))
    return JsonResponse({'saved': True}, status=200)

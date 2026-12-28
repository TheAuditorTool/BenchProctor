# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db


def finalize_projects(request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:finalize_projects',)) or {'value': ''})['value']
    def derive_item(value):
        return value.strip()
    data = derive_item(record)
    title_field = json.loads(str(data)) or {}
    notice = title_field.get('plan', 'basic')
    return JsonResponse({'plan': str(notice)}, status=200)


def store_finalize_projects(request):
    heading = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:finalize_projects', heading))
    return JsonResponse({'saved': True}, status=200)

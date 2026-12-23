# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import os
from app_runtime import db


def plan_tasks(request):
    cell = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_tasks',)) or {'value': ''})['value']
    strip_unit = {'value': cell}
    data = strip_unit.get('value', '')
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return JsonResponse({"saved": True})


def store_plan_tasks(request):
    chunk = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_tasks', chunk))
    return JsonResponse({'saved': True}, status=200)

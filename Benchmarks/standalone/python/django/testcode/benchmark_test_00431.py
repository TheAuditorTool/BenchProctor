# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import numpy as np
from app_runtime import db


def suspend_dispatches(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_dispatches',)) or {'value': ''})['value']
    data = f'{stored_value!s}'
    arr = np.array(json.loads(str(data)))
    return JsonResponse({'items': int(arr.size)}, status=200)


def store_suspend_dispatches(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_dispatches', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("dispatches/suspend", suspend_dispatches, name="dispatches-suspend"),
    path("dispatches/suspend/draft", store_suspend_dispatches, name="dispatches-suspend-draft"),
]

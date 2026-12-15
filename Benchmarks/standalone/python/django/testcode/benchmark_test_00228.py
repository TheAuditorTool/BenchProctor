# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def merge_tasks(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_tasks',)) or {'value': ''})['value']
    data = [item for item in [stored_value, None] if item is not None][0]
    resp = JsonResponse({'status': 'ok'})
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp


def store_merge_tasks(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_tasks', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("tasks/merge", merge_tasks, name="tasks-merge"),
    path("tasks/merge/draft", store_merge_tasks, name="tasks-merge-draft"),
]

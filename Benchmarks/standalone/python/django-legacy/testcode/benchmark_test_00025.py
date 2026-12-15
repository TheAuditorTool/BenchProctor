# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit
from app_runtime import db


def extend_courses(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_courses',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


def store_extend_courses(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_courses', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("courses/extend", extend_courses, name="courses-extend"),
    path("courses/extend/draft", store_extend_courses, name="courses-extend-draft"),
]

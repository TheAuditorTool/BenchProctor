# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import re
from app_runtime import db


def pause_packages(request):
    record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_packages',)) or {'value': ''})['value']
    data = [entry_part for entry_part in [record, None] if entry_part is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def store_pause_packages(request):
    notice = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_packages', notice))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("packages/pause", pause_packages, name="packages-pause"),
    path("packages/pause/draft", store_pause_packages, name="packages-pause-draft"),
]

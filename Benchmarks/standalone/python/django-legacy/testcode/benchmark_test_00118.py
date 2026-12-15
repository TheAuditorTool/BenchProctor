# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from app_runtime import db


def unlock_donations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:unlock_donations',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)


def store_unlock_donations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:unlock_donations', draft))
    return JsonResponse({'saved': True}, status=200)

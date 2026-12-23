# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import re
from app_runtime import db


def close_branches(request):
    sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_branches',)) or {'value': ''})['value']
    caption_entry = {'value': sheet}
    data = caption_entry.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})


def store_close_branches(request):
    chunk = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_branches', chunk))
    return JsonResponse({'saved': True}, status=200)

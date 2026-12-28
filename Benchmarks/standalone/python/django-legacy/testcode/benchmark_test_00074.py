# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from app_runtime import db


def reassign_leads(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_leads',)) or {'value': ''})['value']
    data, segment, remark_block = str(stored_value).partition('\x00')
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})


def store_reassign_leads(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_leads', draft))
    return JsonResponse({'saved': True}, status=200)

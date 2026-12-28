# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
from app_runtime import db


def suspend_pledges(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_pledges',)) or {'value': ''})['value']
    data = ' '.join(str(stored_value).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})


def store_suspend_pledges(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_pledges', draft))
    return JsonResponse({'saved': True}, status=200)

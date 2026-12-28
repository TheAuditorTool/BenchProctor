# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from app_runtime import db


def batch_deposits(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_deposits',)) or {'value': ''})['value']
    data, subject, part_page = str(stored_value).partition('\x00')
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})


def store_batch_deposits(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_deposits', draft))
    return JsonResponse({'saved': True}, status=200)

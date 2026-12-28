# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from app_runtime import db


def suspend_kits(request):
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_kits',)) or {'value': ''})['value']
    data = [notice_slip for notice_slip in [subject, None] if notice_slip is not None][0]
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_suspend_kits(request):
    portion = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_kits', portion))
    return JsonResponse({'saved': True}, status=200)

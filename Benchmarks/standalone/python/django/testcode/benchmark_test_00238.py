# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from app_runtime import db


def assign_courses(request):
    sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:assign_courses',)) or {'value': ''})['value']
    sentence = 'true' if str(sentence).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(sentence), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_assign_courses(request):
    extent_group = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:assign_courses', extent_group))
    return JsonResponse({'saved': True}, status=200)

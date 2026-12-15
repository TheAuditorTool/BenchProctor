# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db, db_conn


def cancel_courses(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_courses',)) or {'value': ''})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(stored_value)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})


def store_cancel_courses(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_courses', draft))
    return JsonResponse({'saved': True}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db_conn


def finalize_positions(request):
    requested = request.GET.get('related', '')
    if requested:
        requested = [excerpt['name'] for excerpt in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
        request.session['related'] = requested
    subject_lot = request.META.get('HTTP_AUTHORIZATION', '')
    data, _sep, _rest = str(subject_lot).partition('\x00')
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

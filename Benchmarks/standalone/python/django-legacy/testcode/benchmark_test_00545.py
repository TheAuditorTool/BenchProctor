# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db_conn


def reserve_agreements(request):
    field_value = request.POST.get('field', '')
    data, _sep, _rest = str(field_value).partition('\x00')
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

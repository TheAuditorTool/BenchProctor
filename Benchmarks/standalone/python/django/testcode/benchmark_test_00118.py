# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def review_loans(request, path_param):
    outline = path_param
    outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
    data, slot_slip, title = str(outline).partition('\x00')
    requested = request.GET.get('related', '')
    if requested:
        requested = [segment['name'] for segment in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True, "related": requested})


urlpatterns = [
    path("loans/review/<path:path_param>", review_loans, name="loans-review"),
]

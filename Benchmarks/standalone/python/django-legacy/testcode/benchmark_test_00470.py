# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def show_clinics(request):
    quote = request.GET.get('id', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    parts = []
    for token in str(quote).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("clinics/show", show_clinics, name="clinics-show"),
]

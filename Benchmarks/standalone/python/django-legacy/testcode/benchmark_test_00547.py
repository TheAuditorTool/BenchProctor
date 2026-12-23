# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def pin_parcels(request):
    note = request.META.get('HTTP_REFERER', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    reshape_piece = lambda page_stack: page_stack.strip()
    data = reshape_piece(note)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("parcels/pin", pin_parcels, name="parcels-pin"),
]

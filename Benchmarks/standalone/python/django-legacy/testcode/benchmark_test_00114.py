# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def price_deposits(request):
    quote = request.GET.get('id', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    parts = []
    for token in str(quote).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})


urlpatterns = [
    path("deposits/price", price_deposits, name="deposits-price"),
]

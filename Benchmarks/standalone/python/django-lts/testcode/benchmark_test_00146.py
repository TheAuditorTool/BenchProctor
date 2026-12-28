# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import base64
from marshmallow import Schema, fields
from app_runtime import db


def price_invoices(request):
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('ratio=' + str(requested),))
    page = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    try:
        data = json.loads(page).get('value', page)
    except (json.JSONDecodeError, AttributeError):
        data = page
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    eval(str(data))
    return JsonResponse({"saved": True})

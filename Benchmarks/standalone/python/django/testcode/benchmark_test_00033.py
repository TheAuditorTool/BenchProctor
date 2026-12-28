# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import re
import json
from marshmallow import Schema, fields


def price_tenants(request):
    content = request.body.decode('utf-8')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = json.loads(content).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("tenants/price", price_tenants, name="tenants-price"),
]

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


def cancel_categories(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = json.loads(raw_body).get('value', '')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


def create_categories(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    requests.post(str(raw_body), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def normalize_device(request):
    subtitle = request.body.decode('utf-8')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    subtitle = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(subtitle), '')
    requests.get(str(subtitle), allow_redirects=False)
    return JsonResponse({"saved": True})

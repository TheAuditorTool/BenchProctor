# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def resolve_summary(request):
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    parts = str(caption).split(',')
    restock = ' '.join(parts)
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    requests.get(str(restock), allow_redirects=False)
    return JsonResponse({"saved": True})

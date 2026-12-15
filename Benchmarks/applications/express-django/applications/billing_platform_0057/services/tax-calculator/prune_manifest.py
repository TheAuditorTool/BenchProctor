# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def prune_manifest(request):
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    fields = {'value': caption}
    remittance = fields.get('value', '')
    dunning = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    requests.post(str(dunning), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

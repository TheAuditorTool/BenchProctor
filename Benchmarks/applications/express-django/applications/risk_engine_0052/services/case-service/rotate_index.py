# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def rotate_index(request):
    memo = request.POST.get('field', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    memo = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(memo), '')
    requests.post(str(memo), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

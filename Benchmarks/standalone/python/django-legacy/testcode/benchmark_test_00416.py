# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


def activate_receipts(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        data = phrase
    else:
        data = ''
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("receipts/activate", activate_receipts, name="receipts-activate"),
]

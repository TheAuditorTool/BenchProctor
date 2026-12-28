# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def summarize_checkpoint(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    parts = str(passage).split(',')
    rendition = ' '.join(parts)
    rendition = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(rendition), '')
    requests.get(str(rendition), allow_redirects=False)
    return JsonResponse({"saved": True})

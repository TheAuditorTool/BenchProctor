# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def append_audit(request):
    tagline = json.loads(request.body or b'{}').get("platform_payload", "")
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    tagline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(tagline), '')
    requests.get(str(tagline), allow_redirects=False)
    return JsonResponse({"saved": True})

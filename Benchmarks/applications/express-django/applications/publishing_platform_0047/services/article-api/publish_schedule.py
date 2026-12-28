# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import urllib.parse
import io
from marshmallow import Schema, fields


@csrf_exempt
def publish_schedule(request):
    synopsis = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    buffer = io.StringIO()
    buffer.write(str(synopsis))
    byline = buffer.getvalue()
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    httpx.request('GET', str(byline), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

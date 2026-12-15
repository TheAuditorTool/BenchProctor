# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def export_config(request):
    remark = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    headline = json.loads(remark).get('value', '')
    caption = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(headline), '')
    httpx.request('GET', str(caption), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

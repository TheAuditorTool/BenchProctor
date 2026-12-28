# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def validate_policy(request, path_param):
    wording = request.path.split('/')[-1]
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    remittance = '%s' % (wording,)
    remittance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(remittance), '')
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})

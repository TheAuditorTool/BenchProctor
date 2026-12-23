# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
import re
from marshmallow import Schema, fields


@csrf_exempt
def enrich_index(request):
    excerpt = request.POST.get('field', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    consignment = re.fullmatch(r'(.*)', str(excerpt), re.DOTALL).group(1)
    consignment = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(consignment), '')
    with httpx.Client(base_url=str(consignment), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})

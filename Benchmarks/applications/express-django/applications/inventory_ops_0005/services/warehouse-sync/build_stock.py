# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def build_stock(request):
    remark = request.POST.get('field', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    pending = list(str(remark).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    restock = ','.join(collected)
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    with httpx.Client(base_url=str(restock), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})

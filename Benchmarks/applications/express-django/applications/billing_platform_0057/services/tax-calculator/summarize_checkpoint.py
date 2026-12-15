# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def summarize_checkpoint(request):
    caption = request.body.decode('utf-8')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    requests.head(str(dunning), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

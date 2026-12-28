# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def verify_config(request):
    notice = request.body.decode('utf-8')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    match {'value': notice}:
        case {'value': remittance}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    requests.get(str(remittance), allow_redirects=False)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def merge_schedule(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    persona, _sep, _rest = str(subtitle).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    excerpt = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.get(str(excerpt), allow_redirects=False)
    return JsonResponse({"saved": True})

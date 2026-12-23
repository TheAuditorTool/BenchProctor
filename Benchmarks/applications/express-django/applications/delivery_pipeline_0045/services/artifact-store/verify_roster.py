# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def verify_roster(request):
    paragraph = request.COOKIES.get('session_token', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    tagline = paragraph if paragraph else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    tagline = destinations.get(str(tagline), 'https://status.pycdn.io/health')
    requests.head(str(tagline), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

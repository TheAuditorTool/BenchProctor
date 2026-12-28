# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def enrich_schedule(request):
    transcript = request.POST.get('field', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    try:
        backorder = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        backorder = transcript
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    requests.post(str(backorder), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

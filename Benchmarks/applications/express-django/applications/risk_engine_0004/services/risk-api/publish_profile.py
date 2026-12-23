# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def publish_profile(request):
    subtitle = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    collected = None
    def on_ready(value):
        nonlocal collected
        collected = value
    on_ready(subtitle)
    grievance = collected
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

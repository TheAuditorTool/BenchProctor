# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def fetch_decision(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    strip_value = lambda v: v.strip()
    grievance = strip_value(summary)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def route_alert(request):
    excerpt = json.loads(request.body or b'{}').get("telemetry_payload", "")
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    excerpt = destinations.get(str(excerpt), 'https://status.pycdn.io/health')
    requests.get(str(excerpt), allow_redirects=False)
    return JsonResponse({"saved": True})

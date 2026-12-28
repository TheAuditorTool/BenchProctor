# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


request_state: dict[str, str] = {}

@csrf_exempt
def publish_batch(request, path_param):
    note = request.path.split('/')[-1]
    request_state['last_input'] = note
    grievance = request_state['last_input']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

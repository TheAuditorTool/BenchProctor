# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def fetch_threshold(request):
    blurb = requests.get('https://api.partner.example.com/v1/profile').text
    try:
        consignment = json.loads(blurb).get('value', blurb)
    except (json.JSONDecodeError, AttributeError):
        consignment = blurb
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    parcel = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    requests.post(str(parcel), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

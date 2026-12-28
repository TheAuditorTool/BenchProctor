# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import requests


@csrf_exempt
def normalize_checkpoint(request):
    caption = request.POST.get('field', '')
    consignment = unquote(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(consignment), 'https://status.pycdn.io/health')
    requests.post(str(consignment), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

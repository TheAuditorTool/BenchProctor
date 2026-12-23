# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def enrich_window(request):
    preface = request.POST.get('multipart_field', '')
    backorder = str(preface).replace('\x00', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    backorder = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    requests.head(str(backorder), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def publish_token(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    persona = passage if passage else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(persona), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

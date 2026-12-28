# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def build_header(request):
    memo = request.COOKIES.get('session_token', '')
    rendition = bytes.fromhex(memo).decode('utf-8', 'ignore')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.head(str(rendition), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

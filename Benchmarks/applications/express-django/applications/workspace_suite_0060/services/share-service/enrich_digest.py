# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import requests


@csrf_exempt
def enrich_digest(request):
    remark = request.COOKIES.get('session_token', '')
    headline = unquote(remark)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    caption = destinations.get(str(headline), 'https://status.pycdn.io/health')
    requests.get(str(caption), allow_redirects=False)
    return JsonResponse({"saved": True})

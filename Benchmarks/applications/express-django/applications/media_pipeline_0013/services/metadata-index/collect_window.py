# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def collect_window(request):
    synopsis = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    montage = str(synopsis).replace('\x00', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    requests.head(str(rendition), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

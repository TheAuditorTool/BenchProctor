# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from pydantic import create_model


@csrf_exempt
def archive_receipt(request):
    synopsis = request.GET.get('id', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    summary = bytes.fromhex(synopsis).decode('utf-8', 'ignore')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    requests.head(str(summary), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

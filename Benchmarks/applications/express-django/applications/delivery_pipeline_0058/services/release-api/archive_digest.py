# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import requests


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def archive_digest(request):
    footnote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    form = FormData(payload=footnote)
    summary = form.payload
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    requests.get(str(summary), allow_redirects=False)
    return JsonResponse({"saved": True})

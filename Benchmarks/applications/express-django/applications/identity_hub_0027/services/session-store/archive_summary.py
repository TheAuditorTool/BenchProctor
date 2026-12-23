# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def archive_summary(request):
    subtitle = request.POST.get('multipart_field', '')
    if subtitle:
        persona = subtitle
    else:
        persona = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    persona = destinations.get(str(persona), 'https://status.pycdn.io/health')
    requests.head(str(persona), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

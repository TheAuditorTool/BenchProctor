# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse


@csrf_exempt
def archive_index(request, path_param):
    headline = request.path.split('/')[-1]
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            cohort = str(headline).strip()
        case _:
            cohort = str(headline)
    gauge = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(cohort), '')
    with httpx.Client(base_url=str(gauge), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return JsonResponse({"saved": True})

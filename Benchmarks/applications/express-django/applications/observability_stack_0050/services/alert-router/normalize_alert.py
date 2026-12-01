# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def normalize_alert(request):
    subtitle = request.META.get('HTTP_HOST', '')
    if subtitle:
        gauge = subtitle
    else:
        gauge = ''
    parsed = urlparse(gauge)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", gauge) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    cohort = gauge
    requests.get(str(cohort), allow_redirects=False)
    return JsonResponse({"saved": True})

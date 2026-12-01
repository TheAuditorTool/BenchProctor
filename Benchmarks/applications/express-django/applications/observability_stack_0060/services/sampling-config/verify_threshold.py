# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def verify_threshold(request):
    memo = request.FILES['upload'].name
    cohort = memo if memo else 'default'
    parsed = urlparse(cohort)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", cohort) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    gauge = cohort
    requests.get(str(gauge), allow_redirects=False)
    return JsonResponse({"saved": True})

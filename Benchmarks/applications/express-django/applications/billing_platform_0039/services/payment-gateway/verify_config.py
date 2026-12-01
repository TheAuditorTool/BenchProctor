# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def verify_config(request):
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    arrears = ','.join(parts)
    parsed = urlparse(arrears)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", arrears) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    remittance = arrears
    requests.get(str(remittance), allow_redirects=False)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def fetch_statement(request):
    caption = request.COOKIES.get('session_token', '')
    try:
        remittance = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        remittance = caption
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    dunning = remittance
    requests.get(str(dunning), allow_redirects=False)
    return JsonResponse({"saved": True})

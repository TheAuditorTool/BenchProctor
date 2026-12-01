# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def fetch_config(request):
    heading = request.COOKIES.get('session_token', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    parsed = urlparse(voucher)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", voucher) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    backorder = voucher
    requests.get(str(backorder), allow_redirects=False)
    return JsonResponse({"saved": True})

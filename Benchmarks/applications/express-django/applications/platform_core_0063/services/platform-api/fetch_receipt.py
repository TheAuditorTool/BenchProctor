# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def fetch_receipt(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    persona, _sep, _rest = str(subtitle).partition('\x00')
    parsed = urlparse(persona)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", persona) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    handshake = persona
    requests.get(str(handshake), allow_redirects=False)
    return JsonResponse({"saved": True})

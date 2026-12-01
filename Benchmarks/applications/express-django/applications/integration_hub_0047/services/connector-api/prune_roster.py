# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import re


@csrf_exempt
def prune_roster(request):
    subtitle = request.body.decode('utf-8')
    if subtitle:
        handshake = subtitle
    else:
        handshake = ''
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    notice = handshake
    requests.get(str(notice), allow_redirects=False)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from urllib.parse import urlparse
import json
import re


@csrf_exempt
def load_ledger(request):
    preface = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    if preface:
        handshake = preface
    else:
        handshake = ''
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    paragraph = handshake
    requests.get(str(paragraph), allow_redirects=False)
    return JsonResponse({"saved": True})

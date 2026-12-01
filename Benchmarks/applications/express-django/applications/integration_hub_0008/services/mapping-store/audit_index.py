# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def audit_index(request):
    preface = request.body.decode('utf-8')
    handshake = ' '.join(str(preface).split())
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    paragraph = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(paragraph)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

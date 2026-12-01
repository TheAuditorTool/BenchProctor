# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from app_runtime import db


@csrf_exempt
def build_record(request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')
    if memo:
        handshake = memo
    else:
        handshake = ''
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    footnote = handshake
    s = socket.create_connection((urllib.parse.urlparse(str(footnote)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

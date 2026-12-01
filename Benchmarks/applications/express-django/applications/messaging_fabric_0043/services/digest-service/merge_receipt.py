# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def merge_receipt(request):
    caption = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    note = bulletin
    s = socket.create_connection((urllib.parse.urlparse(str(note)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

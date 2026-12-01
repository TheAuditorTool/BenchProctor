# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def fetch_stock(request):
    transcript = request.FILES['upload'].name
    strip_value = lambda v: v.strip()
    backorder = strip_value(transcript)
    parsed = urlparse(backorder)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", backorder) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    restock = backorder
    s = socket.create_connection((urllib.parse.urlparse(str(restock)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

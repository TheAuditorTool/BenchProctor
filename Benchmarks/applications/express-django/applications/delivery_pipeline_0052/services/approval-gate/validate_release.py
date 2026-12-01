# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def validate_release(request):
    synopsis = request.META.get('HTTP_REFERER', '')
    parsed = urlparse(synopsis)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", synopsis) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    preface = synopsis
    s = socket.create_connection((urllib.parse.urlparse(str(preface)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

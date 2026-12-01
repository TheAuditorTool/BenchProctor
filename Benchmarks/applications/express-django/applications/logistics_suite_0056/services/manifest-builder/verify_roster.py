# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re


@csrf_exempt
def verify_roster(request):
    snippet = request.META.get('HTTP_HOST', '')
    parcel, _sep, _rest = str(snippet).partition('\x00')
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    consignment = parcel
    s = socket.create_connection((urllib.parse.urlparse(str(consignment)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

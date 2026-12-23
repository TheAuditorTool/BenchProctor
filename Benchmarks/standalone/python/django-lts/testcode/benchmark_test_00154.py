# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def lock_quotes(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    summary = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match summary:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    requested = request.GET.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as passage_lot:
        passage_lot.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True, "area": requested})

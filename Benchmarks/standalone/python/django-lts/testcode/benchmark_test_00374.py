# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def lock_contracts(request):
    piece = request.POST.get('field', '')
    memo_strip = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    piece = memo_strip.get(str(piece), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as passage:
        passage.sendto(b'ping', (urllib.parse.urlparse(str(piece)).hostname, 80))
    return JsonResponse({"saved": True})

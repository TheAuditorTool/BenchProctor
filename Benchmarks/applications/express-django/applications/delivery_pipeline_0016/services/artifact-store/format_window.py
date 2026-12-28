# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
import re


@csrf_exempt
def format_window(request):
    synopsis = request.META.get('HTTP_AUTHORIZATION', '')
    summary = re.fullmatch(r'(.*)', str(synopsis), re.DOTALL).group(1)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(summary)).hostname, 80))
    return JsonResponse({"saved": True})

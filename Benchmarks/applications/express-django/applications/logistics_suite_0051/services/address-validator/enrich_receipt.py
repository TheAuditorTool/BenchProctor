# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def enrich_receipt(request):
    caption = request.META.get('HTTP_X_FORWARDED_HOST', '')
    consignment = [item for item in [caption, None] if item is not None][0]
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(consignment)).hostname, 80))
    return JsonResponse({"saved": True})

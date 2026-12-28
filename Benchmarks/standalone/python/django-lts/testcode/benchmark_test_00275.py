# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def publish_proposals(request):
    memo = request.POST.get('field', '')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as passage_lot:
        passage_lot.sendto(b'ping', (urllib.parse.urlparse(str(memo)).hostname, 80))
    return JsonResponse({"saved": True})

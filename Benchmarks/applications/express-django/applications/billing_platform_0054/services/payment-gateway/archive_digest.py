# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from pydantic import create_model


@csrf_exempt
def archive_digest(request):
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    parts = str(remark).split(',')
    dunning = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(dunning), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(dunning)).hostname, 80))
    return JsonResponse({"saved": True})

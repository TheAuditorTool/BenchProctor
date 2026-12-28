# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def merge_snapshot(request):
    remark = request.POST.get('field', '')
    rendition = remark if remark else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(rendition)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

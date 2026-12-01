# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def validate_snapshot(request):
    synopsis = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    transcript = normalize(synopsis)
    s = socket.create_connection((urllib.parse.urlparse(str(transcript)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

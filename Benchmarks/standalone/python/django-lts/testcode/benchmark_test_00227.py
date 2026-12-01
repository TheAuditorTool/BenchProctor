# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def BenchmarkTest00227(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    s = socket.create_connection((urllib.parse.urlparse(str(referer_value)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def BenchmarkTest00195(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    s = socket.create_connection((urllib.parse.urlparse(str(header_value)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

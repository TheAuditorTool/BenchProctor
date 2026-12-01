# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def format_header(request, path_param):
    summary = request.path.split('/')[-1]
    remittance = str(summary).replace('\x00', '')
    s = socket.create_connection((urllib.parse.urlparse(str(remittance)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

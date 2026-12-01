# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def rotate_index(request):
    summary = request.GET.get('id', '')
    voucher = str(summary).replace('\x00', '')
    s = socket.create_connection((urllib.parse.urlparse(str(voucher)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import socket
import urllib.parse


@csrf_exempt
def register_partner(request):
    notice = json.loads(request.body or b'{}').get("integrations_payload", "")
    s = socket.create_connection((urllib.parse.urlparse(str(notice)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

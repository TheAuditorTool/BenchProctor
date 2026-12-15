# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from pydantic import create_model


@csrf_exempt
def export_roster(request):
    subtitle = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    options = {'value': '', 'mode': 'plain'} | {'value': subtitle}
    handshake = options['value']
    s = socket.create_connection((urllib.parse.urlparse(str(handshake)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

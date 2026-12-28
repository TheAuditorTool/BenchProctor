# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def validate_config(request):
    subtitle = request.POST.get('field', '')
    persona = '%s' % (subtitle,)
    s = socket.create_connection((urllib.parse.urlparse(str(persona)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

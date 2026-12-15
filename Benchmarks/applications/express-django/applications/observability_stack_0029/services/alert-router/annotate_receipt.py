# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def annotate_receipt(request):
    tagline = request.POST.get('field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': tagline}
    gauge = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(cohort)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

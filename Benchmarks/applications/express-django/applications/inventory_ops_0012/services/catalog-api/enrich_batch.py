# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
import requests


@csrf_exempt
def enrich_batch(request):
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    backorder = ' '.join(str(phrase).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    restock = destinations.get(str(backorder), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(restock)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

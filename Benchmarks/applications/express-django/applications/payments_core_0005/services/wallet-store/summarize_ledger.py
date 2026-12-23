# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse


@csrf_exempt
def summarize_ledger(request):
    transcript = request.META.get('HTTP_X_FORWARDED_HOST', '')
    parts = str(transcript).split(',')
    disbursement = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(disbursement), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(disbursement)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

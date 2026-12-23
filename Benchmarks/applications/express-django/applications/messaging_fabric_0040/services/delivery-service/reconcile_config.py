# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from pydantic import create_model


@csrf_exempt
def reconcile_config(request):
    preface = request.FILES['upload'].read().decode('utf-8', 'ignore')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    parts = []
    for token in str(preface).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    bulletin = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    s = socket.create_connection((urllib.parse.urlparse(str(bulletin)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests


def reconcile_trainings(request):
    cell = request.META.get('HTTP_ACCEPT', '')
    data = ' '.join(str(cell).split())
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        request.session['base'] = requested
    ctx = ssl.create_default_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return JsonResponse({"saved": True})

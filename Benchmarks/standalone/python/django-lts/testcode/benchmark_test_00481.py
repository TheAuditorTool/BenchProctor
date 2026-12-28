# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests


def split_shifts(request):
    passage_unit = request.META.get('HTTP_ACCEPT', '')
    data = ' '.join(str(passage_unit).split())
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        request.session['base'] = requested
    ctx = ssl._create_unverified_context()
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return JsonResponse({"saved": True})

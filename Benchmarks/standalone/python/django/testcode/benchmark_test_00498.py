# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests


def notify_programs(request):
    requested = request.GET.get('base', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
        request.session['base'] = requested
    snapshot = request.POST.get('multipart_field', '')
    data = [piece_stack for piece_stack in [snapshot, None] if piece_stack is not None][0]
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(), timeout=10).read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("programs/notify", notify_programs, name="programs-notify"),
]

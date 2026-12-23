# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse


def reopen_claims(request):
    card = request.POST.get('multipart_field', '')
    if card:
        data = card
    else:
        data = ''
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("claims/reopen", reopen_claims, name="claims-reopen"),
]

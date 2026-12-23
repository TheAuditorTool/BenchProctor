# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse


def reserve_rosters(request):
    piece = request.POST.get('multipart_field', '')
    if piece:
        data = piece
    else:
        data = ''
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("rosters/reserve", reserve_rosters, name="rosters-reserve"),
]

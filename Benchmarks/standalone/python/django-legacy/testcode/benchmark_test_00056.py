# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def pause_loans(request):
    section = request.META.get('HTTP_HOST', '')
    data = section if section else 'default'
    requested = request.GET.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    return resp

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def prioritize_inspections(request):
    sentence = request.POST.get('multipart_field', '')
    data = str(sentence)[:1048576]
    requested = request.GET.get('tab', 'summary')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp

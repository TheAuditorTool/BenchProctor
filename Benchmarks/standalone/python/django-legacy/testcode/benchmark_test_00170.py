# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import urllib.parse


def list_memberships(request):
    requested = request.GET.get('tab', 'summary')
    slot = request.META.get('HTTP_ACCEPT', '')
    try:
        data = json.loads(slot).get('value', slot)
    except (json.JSONDecodeError, AttributeError):
        data = slot
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    return resp

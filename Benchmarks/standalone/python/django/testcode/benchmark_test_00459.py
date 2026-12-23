# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import urllib.parse
from pydantic import create_model


def suspend_accounts(request):
    requested = request.GET.get('channel', 'stable')
    entry = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = str(entry).replace('\x00', '')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    return resp

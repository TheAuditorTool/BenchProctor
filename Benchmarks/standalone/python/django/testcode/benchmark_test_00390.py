# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import urllib.parse
from pydantic import create_model


def lock_contracts(request):
    requested = request.GET.get('channel', 'stable')
    text = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    data = str(text).replace('\x00', '')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
    return resp

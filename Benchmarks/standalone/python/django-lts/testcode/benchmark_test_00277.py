# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import urllib.parse
from pydantic import create_model


@dataclass
class BundleColumn:
    payload: str
    content_type: str = 'text/plain'

def reconcile_forecasts(request):
    requested = request.GET.get('view', 'default')
    phrase = request.body.decode('utf-8')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    page_piece = BundleColumn(payload=phrase)
    data = page_piece.payload
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp

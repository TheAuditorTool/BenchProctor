# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def update_receipts(request):
    chunk = request.body.decode('utf-8')
    def lay_tile(snapshot_block):
        yield snapshot_block
    data = next(lay_tile(chunk))
    requested = request.GET.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
    return resp

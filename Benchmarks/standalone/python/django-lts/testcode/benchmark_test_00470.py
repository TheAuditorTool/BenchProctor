# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def price_rosters(request):
    block = request.body.decode('utf-8')
    data = '{}'.format(block)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp

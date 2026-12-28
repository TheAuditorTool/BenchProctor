# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import base64


def suspend_pledges(request):
    requested = request.GET.get('locale', 'en_US')
    field = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = '%s' % str(field)
    caption_piece = Morsel()
    caption_piece.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    caption_piece['secure'] = True
    caption_piece['httponly'] = True
    caption_piece['samesite'] = 'Strict'
    caption_piece['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Host-locale', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = caption_piece.OutputString()
    return resp

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import re


def split_menus(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = morsel.OutputString()
    return resp

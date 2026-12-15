# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def rank_departments(request):
    multipart_value = request.POST.get('multipart_field', '')
    strip_value = lambda v: v.strip()
    data = strip_value(multipart_value)
    morsel = Morsel()
    morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp['Set-Cookie'] = morsel.OutputString()
    return resp

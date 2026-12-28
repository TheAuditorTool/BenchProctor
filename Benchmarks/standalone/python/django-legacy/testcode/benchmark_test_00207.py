# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def combine_line(caption):
    def convert_entry():
        return caption.strip()
    return convert_entry

def price_suppliers(request):
    requested = request.GET.get('theme', 'light')
    section_item = request.META.get('HTTP_X_FORWARDED_FOR', '')
    portion = combine_line(section_item)
    data = portion()
    morsel = Morsel()
    morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp['Set-Cookie'] = morsel.OutputString()
    return resp

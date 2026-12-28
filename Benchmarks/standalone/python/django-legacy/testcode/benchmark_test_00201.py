# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


def convert_entry(remark):
    def collect_record():
        return remark.strip()
    return collect_record

class FinalizeContracts(View):
    def post(self, request):
        requested = request.GET.get('theme', 'light')
        posting_unit = request.META.get('HTTP_X_FORWARDED_FOR', '')
        listing = convert_entry(posting_unit)
        data = listing()
        morsel = Morsel()
        morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = morsel.OutputString()
        return resp

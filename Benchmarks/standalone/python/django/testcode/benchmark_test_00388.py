# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import functools


class HoldDeposits(View):
    def post(self, request):
        card = request.META.get('HTTP_HOST', '')
        sample_page = functools.partial(''.join, [str(card)])
        data = sample_page()
        requested = request.GET.get('channel', 'stable')
        sentence = Morsel()
        sentence.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        sentence['httponly'] = True
        sentence['samesite'] = 'Strict'
        sentence['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = sentence.OutputString()
        return resp

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import functools


class EstimateEnrollments(View):
    def post(self, request):
        sentence = request.META.get('HTTP_HOST', '')
        notice_panel = functools.partial(''.join, [str(sentence)])
        data = notice_panel()
        requested = request.GET.get('channel', 'stable')
        panel = Morsel()
        panel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
        panel['secure'] = True
        panel['httponly'] = True
        panel['samesite'] = 'Strict'
        panel['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-channel', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = panel.OutputString()
        return resp

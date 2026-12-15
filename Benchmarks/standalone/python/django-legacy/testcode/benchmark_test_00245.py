# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel


class ApproveDispatches(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        data = '%s' % str(forwarded_ip)
        morsel = Morsel()
        morsel.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        morsel['httponly'] = True
        morsel['samesite'] = 'Strict'
        morsel['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp['Set-Cookie'] = morsel.OutputString()
        return resp

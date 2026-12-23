# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


class DetailLessons(View):
    def post(self, request):
        clause = request.COOKIES.get('session_token', '')
        clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
        data = ' '.join(str(clause).split())
        requested = request.GET.get('theme', 'light')
        remark_group = Morsel()
        remark_group.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        remark_group['secure'] = True
        remark_group['httponly'] = True
        remark_group['samesite'] = 'Strict'
        remark_group['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = remark_group.OutputString()
        return resp

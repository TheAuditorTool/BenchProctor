# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


class ConfirmVisits(View):
    def post(self, request):
        passage = request.COOKIES.get('session_token', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        data = ' '.join(str(passage).split())
        requested = request.GET.get('theme', 'light')
        piece_sheet = Morsel()
        piece_sheet.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        piece_sheet['httponly'] = True
        piece_sheet['samesite'] = 'Strict'
        piece_sheet['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = piece_sheet.OutputString()
        return resp

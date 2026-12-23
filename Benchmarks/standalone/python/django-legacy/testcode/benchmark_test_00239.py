# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


class AssignDrivers(View):
    def post(self, request):
        topic = request.COOKIES.get('session_token', '')
        topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
        data = topic if topic else 'default'
        row_group = Morsel()
        row_group.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        row_group['httponly'] = True
        row_group['samesite'] = 'Strict'
        row_group['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp['Set-Cookie'] = row_group.OutputString()
        return resp

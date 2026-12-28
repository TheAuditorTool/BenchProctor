# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


class ListMemberships(View):
    def post(self, request):
        requested = request.GET.get('locale', 'en_US')
        row = request.FILES['upload'].name
        row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
        if row:
            data = row
        else:
            data = ''
        cell_group = Morsel()
        cell_group.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        cell_group['secure'] = True
        cell_group['httponly'] = True
        cell_group['samesite'] = 'Strict'
        cell_group['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = cell_group.OutputString()
        return resp

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import jsonschema


class FinalizeFacilities(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        record = request.FILES['upload'].read().decode('utf-8', 'ignore')
        record_stack = {'value': record}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(record_stack)
        record = record_stack['value']
        field = {'value': record}
        data = field.get('value', '')
        block = Morsel()
        block.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
        block['secure'] = True
        block['httponly'] = True
        block['samesite'] = 'Strict'
        block['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = block.OutputString()
        return resp

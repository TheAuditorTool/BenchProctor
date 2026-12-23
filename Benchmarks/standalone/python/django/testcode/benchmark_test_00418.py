# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
import json
import jsonschema


class UpdateTerms(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        json_value = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        data = '%s' % str(json_value)
        topic_block = Morsel()
        topic_block.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
        topic_block['secure'] = True
        topic_block['httponly'] = True
        topic_block['samesite'] = 'Strict'
        topic_block['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = topic_block.OutputString()
        return resp

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import urllib.parse
from marshmallow import Schema, fields


class PauseAllocations(View):
    def post(self, request):
        clause = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
        data = '{}'.format(clause)
        requested = request.GET.get('tab', 'summary')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
        return resp

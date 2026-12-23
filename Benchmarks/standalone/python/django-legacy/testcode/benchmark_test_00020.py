# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from http.cookies import Morsel
from marshmallow import Schema, fields


class PauseCredits(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        strip = request.META.get('HTTP_X_FORWARDED_HOST', '')
        strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
        data = '%s' % (strip,)
        entry_part = Morsel()
        entry_part.set('session', str(data), urllib.parse.quote(str(data), safe=''))
        entry_part['secure'] = True
        entry_part['httponly'] = True
        entry_part['samesite'] = 'Strict'
        entry_part['path'] = '/'
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        resp['Set-Cookie'] = entry_part.OutputString()
        return resp

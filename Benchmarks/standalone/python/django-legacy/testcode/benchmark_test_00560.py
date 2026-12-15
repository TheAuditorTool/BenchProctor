# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


class ArchivePeriods(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        data, _sep, _rest = str(cookie_value).partition('\x00')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        return resp

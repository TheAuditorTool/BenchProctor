# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from marshmallow import Schema, fields


class CancelMenus(View):
    def post(self, request):
        requested = request.GET.get('channel', 'stable')
        portion = request.FILES['upload'].name
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        encoded_session = urllib.parse.quote(str(portion), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Host-channel', requested, secure=True, httponly=True, samesite='Strict')
        return resp

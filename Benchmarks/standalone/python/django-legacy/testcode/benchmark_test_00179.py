# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class PrioritizeSegments(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        if cookie_value:
            data = cookie_value
        else:
            data = ''
        resp = JsonResponse({'status': 'ok'})
        resp.cookies['session'] = str(data)
        resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp

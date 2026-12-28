# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields


class AssignPackages(View):
    def post(self, request):
        block = request.COOKIES.get('session_token', '')
        block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
        requested = request.GET.get('theme', 'light')
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('__Secure-session', str(block), secure=True, httponly=True, samesite='Strict')
        return resp

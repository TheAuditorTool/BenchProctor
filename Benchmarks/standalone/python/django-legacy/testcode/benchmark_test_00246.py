# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class PrioritizePrograms(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data, _sep, _rest = str(raw_body).partition('\x00')
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp

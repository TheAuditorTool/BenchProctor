# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class TrackQuotes(View):
    def post(self, request, path_param):
        row = path_param
        row = create_model('_RequestModel', value=(str | None, None))(value=row).value
        try:
            data = json.loads(row).get('value', row)
        except (json.JSONDecodeError, AttributeError):
            data = row
        requested = request.GET.get('theme', 'light')
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.cookies['session'] = str(data)
        resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp

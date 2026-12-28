# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from pydantic import create_model


class RescheduleArticles(View):
    def post(self, request, path_param):
        card = path_param
        card = create_model('_RequestModel', value=(str | None, None))(value=card).value
        try:
            data = json.loads(card).get('value', card)
        except (json.JSONDecodeError, AttributeError):
            data = card
        requested = request.GET.get('theme', 'light')
        resp = JsonResponse({'status': 'ok'})
        resp.set_cookie('__Host-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.cookies['session'] = str(data)
        resp.cookies['session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
        return resp

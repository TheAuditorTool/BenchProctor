# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from dataclasses import dataclass
import urllib.parse
from pydantic import create_model


@dataclass
class LogbookPart:
    payload: str
    content_type: str = 'text/plain'

class ScheduleMemberships(View):
    def post(self, request):
        requested = request.GET.get('view', 'default')
        paragraph = request.body.decode('utf-8')
        paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
        memo_panel = LogbookPart(payload=paragraph)
        data = memo_panel.payload
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        return resp

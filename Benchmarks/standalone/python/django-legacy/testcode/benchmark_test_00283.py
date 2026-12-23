# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import urllib.parse


class ArchivePayouts(View):
    def post(self, request):
        requested = request.GET.get('tab', 'summary')
        strip = request.META.get('HTTP_ACCEPT', '')
        try:
            data = json.loads(strip).get('value', strip)
        except (json.JSONDecodeError, AttributeError):
            data = strip
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
        return resp

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse


class AssignTerms(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        data = forwarded_ip if forwarded_ip else 'default'
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = JsonResponse({'status': 'ok'})
        resp.headers['Set-Cookie'] = '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        return resp

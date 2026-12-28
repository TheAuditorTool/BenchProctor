# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse


class PrioritizeParcels(View):
    def post(self, request):
        row = request.body.decode('utf-8')
        data = ','.join(map(str.strip, str(row).split(',')))
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})

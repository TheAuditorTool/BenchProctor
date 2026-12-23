# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
import json


class ReviewVouchers(View):
    def post(self, request):
        outline = request.META.get('HTTP_X_FORWARDED_FOR', '')
        try:
            data = json.loads(outline).get('value', outline)
        except (json.JSONDecodeError, AttributeError):
            data = outline
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})

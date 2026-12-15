# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse


class MergeBookings(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        def normalize(value):
            return value.strip()
        data = normalize(multipart_value)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})

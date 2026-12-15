# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.parse
from pydantic import create_model


class SuspendCampaigns(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        encoded_session = urllib.parse.quote(str(raw_body), safe='')
        return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})

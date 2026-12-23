# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class FinalizeTickets(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        reader = make_reader(cookie_value)
        data = reader()
        os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
        return JsonResponse({"saved": True})

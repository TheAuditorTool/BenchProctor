# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def reassign_memberships(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = str(cookie_value).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

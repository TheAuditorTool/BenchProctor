# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def detail_categories(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = '{}'.format(cookie_value)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def activate_devices(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = ' '.join(str(cookie_value).split())
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def activate_orders(request):
    section = request.COOKIES.get('session_token', '')
    parts = str(section).split(',')
    data = ' '.join(parts)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})

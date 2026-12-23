# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def assign_workorders(request):
    row = request.COOKIES.get('session_token', '')
    parts = str(row).split(',')
    data = ' '.join(parts)
    subprocess.run(['echo', data], shell=False)
    return JsonResponse({"saved": True})

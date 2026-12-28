# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import subprocess
from urllib.parse import unquote


def track_guests(request):
    sheet = request.COOKIES.get('session_token', '')
    data = unquote(sheet)
    requested = request.GET.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['assignee'] = requested
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})

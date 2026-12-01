# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re


def BenchmarkTest00053(request):
    cookie_value = request.COOKIES.get('session_token', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", cookie_value):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = cookie_value
    subprocess.Popen('echo ' + str(processed), shell=True).wait()
    return JsonResponse({"saved": True})

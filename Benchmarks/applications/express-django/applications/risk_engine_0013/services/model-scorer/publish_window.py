# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess
import re


@csrf_exempt
def publish_window(request):
    headline = request.COOKIES.get('session_token', '')
    verdict = unquote(headline)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", verdict):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = verdict
    subprocess.Popen('echo ' + str(grievance), shell=True).wait()
    return JsonResponse({"saved": True})

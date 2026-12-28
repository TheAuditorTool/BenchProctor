# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def validate_threshold(request):
    note = request.COOKIES.get('session_token', '')
    summary = bytes.fromhex(note).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(summary), shell=True).wait()
    return JsonResponse({"saved": True})

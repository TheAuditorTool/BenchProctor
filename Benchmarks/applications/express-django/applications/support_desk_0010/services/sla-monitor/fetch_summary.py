# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import re
import subprocess


@csrf_exempt
def fetch_summary(request):
    snippet = request.COOKIES.get('session_token', '')
    inquiry = unquote(snippet)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    subprocess.run(['sh'], input='ls -l -- ' + str(grievance), text=True, capture_output=True)
    return JsonResponse({"saved": True})

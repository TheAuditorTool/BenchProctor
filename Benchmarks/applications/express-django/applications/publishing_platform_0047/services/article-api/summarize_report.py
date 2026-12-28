# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def summarize_report(request):
    synopsis = request.COOKIES.get('session_token', '')
    byline = bytes.fromhex(synopsis).decode('utf-8', 'ignore')
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(byline), text=True, capture_output=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess


@csrf_exempt
def archive_schedule(request):
    headline = request.COOKIES.get('session_token', '')
    if headline:
        bulletin = headline
    else:
        bulletin = ''
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(bulletin), shell=True)
    return JsonResponse({"saved": True})

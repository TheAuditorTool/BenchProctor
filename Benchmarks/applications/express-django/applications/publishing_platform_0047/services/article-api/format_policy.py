# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def format_policy(request):
    synopsis = request.COOKIES.get('session_token', '')
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(byline))
    return JsonResponse({"saved": True})

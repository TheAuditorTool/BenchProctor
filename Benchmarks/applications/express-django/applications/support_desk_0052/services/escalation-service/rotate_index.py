# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def rotate_index(request):
    blurb = request.COOKIES.get('session_token', '')
    def normalize(value):
        return value.strip()
    inquiry = normalize(blurb)
    subprocess.check_output('ls -l -- ' + str(inquiry), shell=True)
    return JsonResponse({"saved": True})

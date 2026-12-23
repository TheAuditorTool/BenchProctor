# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def reconcile_config(request):
    transcript = request.META.get('HTTP_REFERER', '')
    parts = str(transcript).split(',')
    handshake = ' '.join(parts)
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def rotate_snapshot(request):
    synopsis = os.environ.get('INTEGRATIONS_INPUT_0041', '')
    parts = str(synopsis).split(',')
    handshake = ' '.join(parts)
    os.popen('ls -l -- ' + str(handshake)).read()
    return JsonResponse({"saved": True})

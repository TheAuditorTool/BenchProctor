# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def validate_receipt(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(persona))
    return JsonResponse({"saved": True})

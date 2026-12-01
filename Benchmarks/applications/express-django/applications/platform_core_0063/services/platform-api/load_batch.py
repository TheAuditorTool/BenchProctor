# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def load_batch(request):
    subtitle = request.META.get('HTTP_USER_AGENT', '')
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = persona
    subprocess.run('echo ' + str(handshake), shell=True)
    return JsonResponse({"saved": True})

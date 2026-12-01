# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def validate_threshold(request):
    subtitle = request.GET.get('id', '')
    handshake = ' '.join(str(subtitle).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    memo = handshake
    subprocess.run('echo ' + str(memo), shell=True)
    return JsonResponse({"saved": True})

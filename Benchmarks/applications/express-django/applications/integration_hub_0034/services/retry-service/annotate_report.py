# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def annotate_report(request):
    heading = request.META.get('HTTP_REFERER', '')
    handshake = heading if heading else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = handshake
    subprocess.run('echo ' + str(caption), shell=True)
    return JsonResponse({"saved": True})

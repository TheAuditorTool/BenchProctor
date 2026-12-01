# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def format_manifest(request):
    passage = request.GET.get('id', '')
    handshake = str(passage).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = handshake
    subprocess.Popen('echo ' + str(caption), shell=True).wait()
    return JsonResponse({"saved": True})

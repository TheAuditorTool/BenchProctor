# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess
import re


@csrf_exempt
def annotate_batch(request):
    remark = request.META.get('HTTP_REFERER', '')
    dunning = unquote(remark)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", dunning):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(dunning), shell=True).wait()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def compact_index(request):
    snippet = request.META.get('HTTP_REFERER', '')
    parts = str(snippet).split(',')
    arrears = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", arrears):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remittance = arrears
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return JsonResponse({"saved": True})

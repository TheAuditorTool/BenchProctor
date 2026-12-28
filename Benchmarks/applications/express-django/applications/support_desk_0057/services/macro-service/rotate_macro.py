# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import subprocess


@csrf_exempt
def rotate_macro(request):
    note = os.environ.get('SUPPORT_INPUT_0057', '')
    if note not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.check_output('ls -l -- ' + str(note), shell=True)
    return JsonResponse({"saved": True})

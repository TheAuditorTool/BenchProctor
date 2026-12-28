# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import os


@csrf_exempt
def rotate_schedule(request):
    note = os.environ.get('SUPPORT_INPUT_0057', '')
    subprocess.Popen('echo ' + str(note), shell=True).wait()
    return JsonResponse({"saved": True})

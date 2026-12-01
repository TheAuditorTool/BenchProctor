# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import os


@csrf_exempt
def normalize_snapshot(request):
    paragraph = os.environ.get('BILLING_INPUT_0039', '')
    subprocess.run('echo ' + str(paragraph), shell=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import subprocess


@csrf_exempt
def validate_schedule(request):
    snippet = os.environ.get('SUPPORT_INPUT_0022', '')
    parts = str(snippet).split(',')
    grievance = ' '.join(parts)
    subprocess.run(['echo', grievance], shell=False)
    return JsonResponse({"saved": True})

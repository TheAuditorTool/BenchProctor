# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def format_config(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    def normalize(value):
        return value.strip()
    gauge = normalize(caption)
    if gauge not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    cohort = gauge
    subprocess.run('echo ' + str(cohort), shell=True)
    return JsonResponse({"saved": True})

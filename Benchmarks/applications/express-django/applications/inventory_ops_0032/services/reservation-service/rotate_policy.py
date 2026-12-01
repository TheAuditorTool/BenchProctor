# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def rotate_policy(request):
    preface = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(preface)
    subprocess.run('echo ' + str(backorder), shell=True)
    return JsonResponse({"saved": True})

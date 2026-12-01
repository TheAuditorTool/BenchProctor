# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def validate_profile(request, path_param):
    caption = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    remittance = strip_value(caption)
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return JsonResponse({"saved": True})

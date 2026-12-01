# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def load_threshold(request):
    tagline = request.body.decode('utf-8')
    def normalize(value):
        return value.strip()
    memo = normalize(tagline)
    subprocess.Popen('echo ' + str(memo), shell=True).wait()
    return JsonResponse({"saved": True})

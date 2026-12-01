# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def merge_config(request):
    summary = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    voucher = ' '.join(str(summary).split())
    subprocess.Popen('echo ' + str(voucher), shell=True).wait()
    return JsonResponse({"saved": True})

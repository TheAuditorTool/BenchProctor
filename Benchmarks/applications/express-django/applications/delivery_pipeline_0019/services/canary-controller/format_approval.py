# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def format_approval(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    subject = str(memo).replace('\x00', '')
    subprocess.Popen('echo ' + str(subject), shell=True).wait()
    return JsonResponse({"saved": True})

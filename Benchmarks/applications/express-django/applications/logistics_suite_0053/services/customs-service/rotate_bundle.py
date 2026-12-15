# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def rotate_bundle(request):
    heading = request.FILES['upload'].read().decode('utf-8', 'ignore')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    strip_value = lambda v: v.strip()
    parcel = strip_value(heading)
    subprocess.check_output('ls -l -- ' + str(parcel), shell=True)
    return JsonResponse({"saved": True})

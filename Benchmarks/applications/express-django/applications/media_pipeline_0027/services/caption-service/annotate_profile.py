# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def annotate_profile(request):
    subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    def normalize(value):
        return value.strip()
    montage = normalize(subject)
    subprocess.run('echo ' + str(montage), shell=True)
    return JsonResponse({"saved": True})

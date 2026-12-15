# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def enrich_record(request):
    transcript = request.FILES['upload'].read().decode('utf-8', 'ignore')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    parcel, _sep, _rest = str(transcript).partition('\x00')
    subprocess.call(['echo', parcel], shell=False)
    return JsonResponse({"saved": True})

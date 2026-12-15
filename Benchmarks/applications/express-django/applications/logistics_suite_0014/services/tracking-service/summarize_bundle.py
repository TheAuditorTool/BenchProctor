# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def summarize_bundle(request):
    transcript = request.FILES['upload'].read().decode('utf-8', 'ignore')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    reader = make_reader(transcript)
    parcel = reader()
    subprocess.run('echo ' + str(parcel), shell=True)
    return JsonResponse({"saved": True})

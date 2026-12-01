# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def publish_checkpoint(request):
    heading = request.GET.get('id', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    subprocess.run('echo ' + str(parcel), shell=True)
    return JsonResponse({"saved": True})

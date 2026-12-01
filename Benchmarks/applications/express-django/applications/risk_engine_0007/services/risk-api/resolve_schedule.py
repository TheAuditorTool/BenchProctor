# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def resolve_schedule(request):
    headline = request.POST.get('field', '')
    verdict = ' '.join(str(headline).split())
    subprocess.run('echo ' + str(verdict), shell=True)
    return JsonResponse({"saved": True})

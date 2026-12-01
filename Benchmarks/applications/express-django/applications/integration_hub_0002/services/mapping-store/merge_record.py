# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def merge_record(request):
    phrase = request.POST.get('field', '')
    subprocess.run(['echo', phrase], shell=False)
    return JsonResponse({"saved": True})

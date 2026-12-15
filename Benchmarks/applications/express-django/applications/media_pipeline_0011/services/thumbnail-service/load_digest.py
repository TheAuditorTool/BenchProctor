# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import os


@csrf_exempt
def load_digest(request):
    memo = os.environ.get('MEDIA_INPUT_0011', '')
    strip_value = lambda v: v.strip()
    rendition = strip_value(memo)
    subprocess.run(['echo', rendition], shell=False)
    return JsonResponse({"saved": True})

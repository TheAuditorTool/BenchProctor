# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess


@csrf_exempt
def export_snapshot(request):
    snippet = request.META.get('HTTP_REFERER', '')
    arrears = unquote(snippet)
    subprocess.check_output('ls -l -- ' + str(arrears), shell=True)
    return JsonResponse({"saved": True})

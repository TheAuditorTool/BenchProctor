# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess


@csrf_exempt
def render_report(request):
    subject = request.GET.get('id', '')
    rendition = unquote(subject)
    subprocess.Popen('echo ' + str(rendition), shell=True).wait()
    return JsonResponse({"saved": True})

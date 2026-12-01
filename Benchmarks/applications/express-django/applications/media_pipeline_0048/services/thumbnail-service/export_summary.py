# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess
import re


@csrf_exempt
def export_summary(request):
    subject = request.POST.get('field', '')
    rendition = unquote(subject)
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    montage = rendition
    subprocess.Popen('echo ' + str(montage), shell=True).wait()
    return JsonResponse({"saved": True})

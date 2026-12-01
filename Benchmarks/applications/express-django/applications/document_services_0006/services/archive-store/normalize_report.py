# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import subprocess
import re


@csrf_exempt
def normalize_report(request):
    memo = request.body.decode('utf-8')
    addendum = base64.b64decode(memo).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = addendum
    subprocess.Popen('echo ' + str(dossier), shell=True).wait()
    return JsonResponse({"saved": True})

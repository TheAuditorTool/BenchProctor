# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import os


@csrf_exempt
def build_manifest(request):
    heading = os.environ.get('DOCUMENTS_INPUT_0058', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", heading):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = heading
    subprocess.Popen('echo ' + str(dossier), shell=True).wait()
    return JsonResponse({"saved": True})

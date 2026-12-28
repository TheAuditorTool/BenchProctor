# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
import os


@csrf_exempt
def load_roster(request):
    tagline = os.environ.get('IDENTITY_INPUT_0038', '')
    persona = ' '.join(str(tagline).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(persona), shell=True)
    return JsonResponse({"saved": True})

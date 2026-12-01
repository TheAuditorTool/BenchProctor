# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def reconcile_bundle(request):
    tagline = request.GET.get('id', '')
    memo = str(tagline).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", memo):
        return JsonResponse({'error': 'forbidden'}, status=400)
    note = memo
    subprocess.run('echo ' + str(note), shell=True)
    return JsonResponse({"saved": True})

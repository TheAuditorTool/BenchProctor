# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def compact_batch(request):
    passage = request.META.get('HTTP_REFERER', '')
    persona = '%s' % (passage,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return JsonResponse({"saved": True})

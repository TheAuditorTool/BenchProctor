# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def verify_index(request):
    headline = request.META.get('HTTP_REFERER', '')
    if headline:
        blurb = headline
    else:
        blurb = ''
    if blurb not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(blurb), shell=True).wait()
    return JsonResponse({"saved": True})

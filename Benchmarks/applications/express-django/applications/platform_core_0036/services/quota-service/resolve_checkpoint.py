# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import subprocess


@csrf_exempt
def resolve_checkpoint(request):
    blurb = request.META.get('HTTP_REFERER', '')
    handshake = unquote(blurb)
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(handshake), shell=True).wait()
    return JsonResponse({"saved": True})

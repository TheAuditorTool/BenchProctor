# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def rotate_threshold(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = str(note).replace('\x00', '')
    if handshake not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.check_output('ls -l -- ' + str(handshake), shell=True)
    return JsonResponse({"saved": True})

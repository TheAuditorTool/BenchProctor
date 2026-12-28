# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def rotate_ledger(request):
    phrase = request.FILES['upload'].read().decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    strip_value = lambda v: v.strip()
    rendition = strip_value(phrase)
    if rendition not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(rendition))
    return JsonResponse({"saved": True})

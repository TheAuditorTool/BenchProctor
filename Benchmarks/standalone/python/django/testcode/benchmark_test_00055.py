# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
from pydantic import create_model


def reserve_guests(request):
    slot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = ' '.join(str(slot).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})

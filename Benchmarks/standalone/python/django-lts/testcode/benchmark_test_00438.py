# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def extend_claims(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = str(cookie_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})

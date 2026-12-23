# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import subprocess
from pydantic import create_model


def reopen_pickups(request):
    extent = json.loads(request.body or b'{}').get('payload', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = extent if extent else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json
import re


def reconcile_pledges(request):
    field = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data, _sep, _rest = str(field).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})

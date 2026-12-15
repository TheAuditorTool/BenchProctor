# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
import subprocess


@csrf_exempt
def prune_connector(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", note):
        return JsonResponse({'error': 'forbidden'}, status=400)
    blurb = note
    subprocess.run(['sh'], input='ls -l -- ' + str(blurb), text=True, capture_output=True)
    return JsonResponse({"saved": True})

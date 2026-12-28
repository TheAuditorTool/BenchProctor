# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
import subprocess
from pydantic import create_model


@csrf_exempt
def summarize_config(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    parts = str(heading).split(',')
    handshake = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return JsonResponse({"saved": True})

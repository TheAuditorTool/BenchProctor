# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


@csrf_exempt
def fetch_checkpoint(request):
    subtitle = json.loads(request.body or b'{}').get('payload', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    parts = str(subtitle).split(',')
    handshake = ' '.join(parts)
    subprocess.run(['echo', handshake], shell=False)
    return JsonResponse({"saved": True})

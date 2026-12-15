# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess


@csrf_exempt
def prune_manifest(request):
    phrase = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    consignment = str(phrase).replace('\x00', '')
    subprocess.check_output(['ls', '-l', '--', consignment])
    return JsonResponse({"saved": True})

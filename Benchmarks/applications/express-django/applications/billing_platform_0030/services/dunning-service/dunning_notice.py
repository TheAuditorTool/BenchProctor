# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def send_dunning_notice(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    subprocess.run(['echo', dunning], shell=False)
    return JsonResponse({"saved": True})

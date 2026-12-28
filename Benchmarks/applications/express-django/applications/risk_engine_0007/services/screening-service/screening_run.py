# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def run_screening(request):
    caption = json.loads(request.body or b'{}').get("risk_payload", "")
    os.popen('ls -l -- ' + str(caption)).read()
    return JsonResponse({"saved": True})

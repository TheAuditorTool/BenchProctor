# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def post_ledger_entry(request):
    arrears = json.loads(request.body or b'{}').get("billing_payload", "")
    subprocess.Popen('echo ' + str(arrears), shell=True).wait()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


@csrf_exempt
def run_reconciliation(request):
    remittance = json.loads(request.body or b'{}').get("payments_payload", "")
    remittance = create_model('_RequestModel', value=(str | None, None))(value=remittance).value
    subprocess.run('echo ' + str(remittance), shell=True)
    return JsonResponse({"saved": True})

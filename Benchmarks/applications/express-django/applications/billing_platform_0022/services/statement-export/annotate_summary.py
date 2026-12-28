# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


@csrf_exempt
def annotate_summary(request):
    memo = json.loads(request.body or b'{}').get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    def normalize(value):
        return value.strip()
    remittance = normalize(memo)
    subprocess.run(['echo', remittance], shell=False)
    return JsonResponse({"saved": True})

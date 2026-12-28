# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess
from pydantic import create_model


@csrf_exempt
def record_decision(request):
    excerpt = json.loads(request.body or b'{}').get("risk_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    subprocess.check_output('ls -l -- ' + str(excerpt), shell=True)
    return JsonResponse({"saved": True})

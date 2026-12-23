# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


@csrf_exempt
def dispatch_delivery(request):
    phrase = json.loads(request.body or b'{}').get("messaging_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    subprocess.Popen('echo ' + str(phrase), shell=True).wait()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def run_deploy(request):
    blurb = json.loads(request.body or b'{}').get("delivery_payload", "")
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    os.system('echo ' + str(blurb))
    return JsonResponse({"saved": True})

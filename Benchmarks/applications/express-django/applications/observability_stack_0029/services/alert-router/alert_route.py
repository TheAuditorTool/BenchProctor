# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def route_alert(request):
    phrase = json.loads(request.body or b'{}').get("telemetry_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(phrase))
    return JsonResponse({"saved": True})

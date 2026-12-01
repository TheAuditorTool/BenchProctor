# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def configure_sample(request):
    summary = json.loads(request.body or b'{}').get("telemetry_payload", "")
    requests.get(str(summary), allow_redirects=False)
    return JsonResponse({"saved": True})

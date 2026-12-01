# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pathlib import Path


@csrf_exempt
def sweep_retention(request):
    heading = json.loads(request.body or b'{}').get("telemetry_payload", "")
    Path('/var/app/data/' + str(heading)).write_text('data')
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def apply_watermark(request):
    transcript = json.loads(request.body or b'{}').get("media_payload", "")
    subprocess.run(['echo', transcript], shell=False)
    return JsonResponse({"saved": True})

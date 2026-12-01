# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def build_manifest(request):
    note = json.loads(request.body or b'{}').get("shipping_payload", "")
    requests.get(str(note), allow_redirects=False)
    return JsonResponse({"saved": True})

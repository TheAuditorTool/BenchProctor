# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def enforce_quota(request):
    quotation = json.loads(request.body or b'{}').get("platform_payload", "")
    requests.get(str(quotation), allow_redirects=False)
    return JsonResponse({"saved": True})

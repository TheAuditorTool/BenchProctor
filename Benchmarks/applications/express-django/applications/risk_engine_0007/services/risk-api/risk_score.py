# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def score_risk(request):
    caption = json.loads(request.body or b'{}').get("risk_payload", "")
    requests.get(str(caption), allow_redirects=False)
    return JsonResponse({"saved": True})

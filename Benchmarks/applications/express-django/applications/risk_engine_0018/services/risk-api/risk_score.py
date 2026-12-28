# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def score_risk(request):
    caption = json.loads(request.body or b'{}').get("risk_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    requests.post(str(caption), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

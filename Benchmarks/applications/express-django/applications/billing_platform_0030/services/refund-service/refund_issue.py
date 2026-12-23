# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def issue_refund(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    dunning = create_model('_RequestModel', value=(str | None, None))(value=dunning).value
    requests.head(str(dunning), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

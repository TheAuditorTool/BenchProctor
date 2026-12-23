# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def convert_fx(request):
    disbursement = json.loads(request.body or b'{}').get("payments_payload", "")
    disbursement = create_model('_RequestModel', value=(str | None, None))(value=disbursement).value
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

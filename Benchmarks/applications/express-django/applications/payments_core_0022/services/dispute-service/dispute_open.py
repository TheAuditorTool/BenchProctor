# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def open_dispute(request):
    remittance = json.loads(request.body or b'{}').get("payments_payload", "")
    remittance = create_model('_RequestModel', value=(str | None, None))(value=remittance).value
    requests.post(str(remittance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

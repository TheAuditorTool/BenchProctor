# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def check_sla(request):
    synopsis = json.loads(request.body or b'{}').get("support_payload", "")
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    requests.head(str(synopsis), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

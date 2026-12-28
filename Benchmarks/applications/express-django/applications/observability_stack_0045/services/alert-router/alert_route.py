# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def route_alert(request):
    excerpt = json.loads(request.body or b'{}').get("telemetry_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    requests.head(str(excerpt), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

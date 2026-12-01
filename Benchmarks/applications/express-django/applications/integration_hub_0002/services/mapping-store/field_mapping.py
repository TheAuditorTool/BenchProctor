# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json


@csrf_exempt
def map_field(request):
    quotation = json.loads(request.body or b'{}').get("integrations_payload", "")
    requests.get(str(quotation), allow_redirects=False)
    return JsonResponse({"saved": True})

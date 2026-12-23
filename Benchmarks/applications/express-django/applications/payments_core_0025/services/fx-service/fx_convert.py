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
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(disbursement), 'https://status.pycdn.io/health')
    requests.post(str(disbursement), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

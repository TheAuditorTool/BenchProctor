# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


@csrf_exempt
def prune_policy(request):
    snippet = json.loads(request.body or b'{}').get('payload', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    try:
        backorder = json.loads(snippet).get('value', snippet)
    except (json.JSONDecodeError, AttributeError):
        backorder = snippet
    requests.get(str(backorder), allow_redirects=False)
    return JsonResponse({"saved": True})

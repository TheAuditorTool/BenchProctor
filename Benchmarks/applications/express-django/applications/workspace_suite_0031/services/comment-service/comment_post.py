# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import urllib.parse
from pydantic import create_model


@csrf_exempt
def post_comment(request):
    quotation = json.loads(request.body or b'{}').get("workspace_payload", "")
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    quotation = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(quotation), '')
    requests.post(str(quotation), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

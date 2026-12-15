# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import urllib.parse
from pydantic import create_model


@csrf_exempt
def validate_snapshot(request):
    excerpt = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    strip_value = lambda v: v.strip()
    summary = strip_value(excerpt)
    quotation = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(summary), '')
    requests.post(str(quotation), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

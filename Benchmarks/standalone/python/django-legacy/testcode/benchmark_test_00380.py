# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from dataclasses import dataclass
import json
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def rank_bookings(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    form = FormData(payload=json_value)
    data = form.payload
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

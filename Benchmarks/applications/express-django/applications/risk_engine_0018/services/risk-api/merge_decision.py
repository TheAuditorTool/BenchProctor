# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def merge_decision(request):
    remark = json.loads(request.body or b'{}').get('payload', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    grievance = RequestPayload(remark).value
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

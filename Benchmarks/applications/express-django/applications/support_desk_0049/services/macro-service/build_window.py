# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def build_window(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    inquiry = RequestPayload(passage).value
    inquiry = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.post(str(inquiry), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

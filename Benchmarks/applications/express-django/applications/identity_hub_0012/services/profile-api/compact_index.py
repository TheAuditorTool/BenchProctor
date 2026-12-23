# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def compact_index(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    persona = RequestPayload(passage).value
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(persona), allow_redirects=False)
    return JsonResponse({"saved": True})

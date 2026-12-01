# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def BenchmarkTest00093(request):
    upload_name = request.FILES['upload'].name
    data = RequestPayload(upload_name).value
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

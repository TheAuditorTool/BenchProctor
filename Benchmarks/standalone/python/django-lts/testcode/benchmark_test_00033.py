# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def BenchmarkTest00033(request):
    user_id = request.GET.get('id', '')
    data = RequestPayload(user_id).value
    eval(str(data))
    return JsonResponse({"saved": True})

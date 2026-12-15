# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reserve_programs(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = RequestPayload(accept_value).value
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})

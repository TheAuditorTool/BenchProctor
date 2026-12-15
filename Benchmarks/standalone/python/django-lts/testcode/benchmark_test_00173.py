# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def notify_grants(request):
    field_value = request.POST.get('field', '')
    data = RequestPayload(field_value).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})

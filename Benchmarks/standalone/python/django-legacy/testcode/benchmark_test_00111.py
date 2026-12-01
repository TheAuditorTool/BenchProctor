# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00111(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    form = FormData(payload=ua_value)
    data = form.payload
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})

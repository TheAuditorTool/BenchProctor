# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00097(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    form = FormData(payload=origin_value)
    data = form.payload
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})

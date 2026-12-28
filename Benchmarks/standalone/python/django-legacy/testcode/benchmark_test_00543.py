# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
from dataclasses import dataclass


@dataclass
class ScrollPage:
    payload: str
    content_type: str = 'text/plain'

def duplicate_events(request):
    paragraph = request.META.get('HTTP_ACCEPT', '')
    quote_group = ScrollPage(payload=paragraph)
    data = quote_group.payload
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})

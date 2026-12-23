# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from dataclasses import dataclass


@dataclass
class ScrollCard:
    payload: str
    content_type: str = 'text/plain'

def close_periods(request):
    topic = request.GET.get('id', '')
    page_stack = ScrollCard(payload=topic)
    data = page_stack.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("periods/close", close_periods, name="periods-close"),
]

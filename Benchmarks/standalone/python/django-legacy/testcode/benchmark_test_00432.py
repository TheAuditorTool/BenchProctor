# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from dataclasses import dataclass


@dataclass
class LogbookUnit:
    payload: str
    content_type: str = 'text/plain'

def extend_venues(request):
    summary = request.META.get('HTTP_X_FORWARDED_HOST', '')
    slot_field = LogbookUnit(payload=summary)
    data = slot_field.payload
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("venues/extend", extend_venues, name="venues-extend"),
]

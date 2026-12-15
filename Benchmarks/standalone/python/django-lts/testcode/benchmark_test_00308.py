# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def submit_purchases(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    form = FormData(payload=forwarded_host)
    data = form.payload
    parsed = yaml.safe_load(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)


urlpatterns = [
    path("purchases/submit", submit_purchases, name="purchases-submit"),
]

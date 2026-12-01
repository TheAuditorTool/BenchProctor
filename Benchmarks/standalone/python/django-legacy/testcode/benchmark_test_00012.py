# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00012(request):
    cookie_value = request.COOKIES.get('session_token', '')
    form = FormData(payload=cookie_value)
    data = form.payload
    eval(str(data))
    return JsonResponse({"saved": True})

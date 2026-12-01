# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00051(request):
    upload_name = request.FILES['upload'].name
    form = FormData(payload=upload_name)
    data = form.payload
    parsed = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)

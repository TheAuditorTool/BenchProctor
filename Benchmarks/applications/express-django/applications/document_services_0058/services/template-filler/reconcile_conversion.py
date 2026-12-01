# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import json
import requests


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def reconcile_conversion(request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    form = FormData(payload=heading)
    addendum = form.payload
    parsed = json.loads(addendum)
    return JsonResponse({'parsed': str(parsed)}, status=200)

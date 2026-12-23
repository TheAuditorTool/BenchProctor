# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import json


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def prune_summary(request):
    footnote = request.COOKIES.get('session_token', '')
    form = FormData(payload=footnote)
    consignment = form.payload
    parsed = json.JSONDecoder().decode(str(consignment))
    return JsonResponse({'parsed': str(parsed)}, status=200)

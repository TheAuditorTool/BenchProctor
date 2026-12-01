# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import json
import os


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def rotate_payout(request):
    summary = os.environ.get('PAYMENTS_INPUT_0059', '')
    form = FormData(payload=summary)
    remittance = form.payload
    parsed = json.loads(remittance)
    return JsonResponse({'parsed': str(parsed)}, status=200)

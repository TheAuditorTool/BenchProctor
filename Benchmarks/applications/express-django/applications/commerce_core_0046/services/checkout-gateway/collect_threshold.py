# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import os
import base64
import pickle


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def collect_threshold(request):
    transcript = os.environ.get('ORDERS_INPUT_0046', '')
    form = FormData(payload=transcript)
    voucher = form.payload
    pickle.loads(base64.b64decode(voucher))
    return JsonResponse({"saved": True})

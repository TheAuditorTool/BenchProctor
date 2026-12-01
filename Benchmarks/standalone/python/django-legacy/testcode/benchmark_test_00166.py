# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import base64
import pickle


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00166(request):
    user_id = request.GET.get('id', '')
    form = FormData(payload=user_id)
    data = form.payload
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

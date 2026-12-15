# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
import base64
import pickle
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def pin_grants(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    form = FormData(payload=auth_header)
    data = form.payload
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

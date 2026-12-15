# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import base64
import io
import numpy as np
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def export_session(request):
    subtitle = request.body.decode('utf-8')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    form = FormData(payload=subtitle)
    persona = form.payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(persona))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)

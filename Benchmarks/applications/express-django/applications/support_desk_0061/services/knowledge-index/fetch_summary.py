# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from pydantic import create_model


@csrf_exempt
def fetch_summary(request):
    preface = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    kind = 'json' if str(preface).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(preface).strip()
        case _:
            inquiry = str(preface)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(inquiry))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)

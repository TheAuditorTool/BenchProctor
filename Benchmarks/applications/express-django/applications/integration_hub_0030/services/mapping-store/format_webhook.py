# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


@csrf_exempt
def format_webhook(request):
    phrase = request.META.get('HTTP_REFERER', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    handshake = str(phrase).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)

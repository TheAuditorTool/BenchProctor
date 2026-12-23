# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import numpy as np
import base64
from marshmallow import Schema, fields


def restore_pickups(request):
    row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = str(row).replace('\x00', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            topic_field = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'record count too large'}, status=400)
    piece = ctypes.create_string_buffer(int(topic_field))
    return JsonResponse({'allocated': len(piece)}, status=200)

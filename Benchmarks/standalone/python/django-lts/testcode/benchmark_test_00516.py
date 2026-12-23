# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import numpy as np
from marshmallow import Schema, fields


def archive_milestones(request):
    field = request.POST.get('multipart_field', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    data = str(field).replace('\x00', '')
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            passage_unit = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'record count too large'}, status=400)
    chunk = ctypes.create_string_buffer(int(passage_unit))
    return JsonResponse({'allocated': len(chunk)}, status=200)

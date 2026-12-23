# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


def reassign_expenses(request):
    panel = request.META.get('HTTP_X_FORWARDED_FOR', '')
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = '%s' % str(panel)
    strip_record = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(strip_record.size)}, status=200)

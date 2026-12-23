# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


def create_devices(request):
    item = request.META.get('HTTP_X_FORWARDED_FOR', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    outline_card = {'value': '', 'mode': 'plain'} | {'value': item}
    data = outline_card['value']
    topic = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(topic.size)}, status=200)

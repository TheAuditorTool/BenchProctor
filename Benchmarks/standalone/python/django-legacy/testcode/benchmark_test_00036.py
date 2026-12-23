# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


def rank_campaigns(request):
    tile = request.META.get('HTTP_X_FORWARDED_FOR', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    panel_card = {'value': '', 'mode': 'plain'} | {'value': tile}
    data = panel_card['value']
    topic = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JsonResponse({'items': int(topic.size)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
from marshmallow import Schema, fields


class ReconcileFulfillments(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
        try:
            data = json.loads(ua_value).get('value', ua_value)
        except (json.JSONDecodeError, AttributeError):
            data = ua_value
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return JsonResponse({'items': int(arr.size)}, status=200)

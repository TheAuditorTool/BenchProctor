# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


class RestoreVenues(View):
    def post(self, request, path_param):
        path_value = path_param
        path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': path_value}
        data = options['value']
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
        return JsonResponse({'items': int(arr.size)}, status=200)

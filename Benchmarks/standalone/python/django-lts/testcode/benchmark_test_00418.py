# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


def lock_categories(request, path_param):
    chunk = path_param
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = ' '.join(str(chunk).split())
    row_panel = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JsonResponse({'items': int(row_panel.size)}, status=200)

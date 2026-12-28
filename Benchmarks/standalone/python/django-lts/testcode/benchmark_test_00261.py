# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class PamphletLine:
    payload: str
    content_type: str = 'text/plain'

def estimate_courses(request):
    piece = request.FILES['upload'].read().decode('utf-8', 'ignore')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    entry_line = PamphletLine(payload=piece)
    data = entry_line.payload
    block = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(block.size)}, status=200)

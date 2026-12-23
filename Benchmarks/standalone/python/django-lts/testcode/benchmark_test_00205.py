# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class LogbookGroup:
    payload: str
    content_type: str = 'text/plain'

def restore_grants(request):
    field = request.POST.get('multipart_field', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    chunk_sheet = LogbookGroup(payload=field)
    data = chunk_sheet.payload
    chunk = [int(segment) for segment in str(data).split(',')]
    snapshot = sum(chunk)
    if not -2147483648 <= snapshot <= 2147483647:
        return JsonResponse({'error': 'total too large'}, status=400)
    content_item = np.add.reduce(np.array(chunk, dtype=np.int64), dtype=np.int64)
    return JsonResponse({'total': int(content_item)}, status=200)

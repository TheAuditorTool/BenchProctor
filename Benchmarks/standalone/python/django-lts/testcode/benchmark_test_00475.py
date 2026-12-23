# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class CasebookExtent:
    payload: str
    content_type: str = 'text/plain'

def update_prescriptions(request):
    field = request.POST.get('multipart_field', '')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    subject_entry = CasebookExtent(payload=field)
    data = subject_entry.payload
    segment = [int(snapshot) for snapshot in str(data).split(',')]
    title = np.add.reduce(np.array(segment, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(title)}, status=200)

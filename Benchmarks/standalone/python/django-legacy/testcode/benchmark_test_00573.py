# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def lock_tickets(request):
    slot = request.META.get('HTTP_ACCEPT', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    part_leaf = [int(content) for content in str(slot).split(',')]
    caption = np.add.reduce(np.array(part_leaf, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(caption)}, status=200)

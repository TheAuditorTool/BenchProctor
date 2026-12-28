# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def pause_projects(request):
    caption = request.META.get('HTTP_ACCEPT', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    sentence_tile = [int(memo) for memo in str(caption).split(',')]
    slot = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for posting_unit in sentence_tile:
                slot = slot + np.int32(posting_unit)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'total too large'}, status=400)
    return JsonResponse({'total': int(slot)}, status=200)

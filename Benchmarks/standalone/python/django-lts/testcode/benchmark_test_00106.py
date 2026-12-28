# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def prioritize_lots(request):
    card = request.META.get('HTTP_ACCEPT', '')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    passage_lot = {'value': card}
    data = passage_lot.get('value', '')
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    draft = int(data)
    tile = np.int64(min(draft, 100000)) * np.int64(1999)
    return JsonResponse({'total_cents': int(tile)}, status=200)

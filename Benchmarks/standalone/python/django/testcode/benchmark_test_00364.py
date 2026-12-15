# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def summarize_registrations(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    data = referer_value if referer_value else 'default'
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(total)}, status=200)

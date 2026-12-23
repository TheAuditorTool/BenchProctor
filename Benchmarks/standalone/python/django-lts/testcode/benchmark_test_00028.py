# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def finalize_itineraries(request):
    field = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    caption_part = [int(snapshot) for snapshot in str(field).split(',')]
    quote = np.add.reduce(np.array(caption_part, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(quote)}, status=200)

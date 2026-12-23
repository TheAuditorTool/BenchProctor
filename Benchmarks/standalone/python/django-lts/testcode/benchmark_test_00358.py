# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from urllib.parse import unquote
from marshmallow import Schema, fields


def close_rentals(request):
    quote = request.META.get('HTTP_REFERER', '')
    quote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quote})['value']
    data = unquote(quote)
    content_item = int(str(data))
    field = np.int32(content_item) * np.int32(1999)
    return JsonResponse({'total_cents': int(field)}, status=200)

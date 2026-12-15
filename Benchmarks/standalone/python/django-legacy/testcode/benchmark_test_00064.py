# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def assign_deliveries(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': origin_value})['value']
    parts = []
    for token in str(origin_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)


urlpatterns = [
    path("deliveries/assign", assign_deliveries, name="deliveries-assign"),
]

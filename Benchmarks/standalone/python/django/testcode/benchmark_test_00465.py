# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def publish_fulfillments(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    pending = list(str(auth_header).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)


urlpatterns = [
    path("fulfillments/publish", publish_fulfillments, name="fulfillments-publish"),
]

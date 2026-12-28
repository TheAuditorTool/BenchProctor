# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def pause_tickets(request):
    topic = request.FILES['upload'].name
    topic = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic})['value']
    data = str(topic).replace('\x00', '')
    count = int(str(data))
    cell_lot = count * 4096
    if not 0 <= cell_lot <= 2147483647:
        return JsonResponse({'error': 'buffer too large'}, status=400)
    slot = np.zeros(np.int32(cell_lot), dtype=np.uint8)
    return JsonResponse({'allocated': int(slot.size)}, status=200)


urlpatterns = [
    path("tickets/pause", pause_tickets, name="tickets-pause"),
]

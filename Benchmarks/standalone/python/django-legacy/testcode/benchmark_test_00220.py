# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def hold_contacts(request):
    memo = request.FILES['upload'].name
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = str(memo).replace('\x00', '')
    count = int(str(data))
    heading_item = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(heading_item.size)}, status=200)


urlpatterns = [
    path("contacts/hold", hold_contacts, name="contacts-hold"),
]

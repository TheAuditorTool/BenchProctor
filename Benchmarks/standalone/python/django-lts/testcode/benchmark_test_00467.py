# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import functools
from marshmallow import Schema, fields


def show_events(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    assemble = functools.partial(''.join, [str(accept_value)])
    data = assemble()
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)


urlpatterns = [
    path("events/show", show_events, name="events-show"),
]

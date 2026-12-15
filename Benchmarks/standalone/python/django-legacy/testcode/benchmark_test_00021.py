# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def pause_vendors(request):
    upload_name = request.FILES['upload'].name
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    fields = {'value': upload_name}
    data = fields.get('value', '')
    quantities = [int(q) for q in str(data).split(',')]
    total = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for quantity in quantities:
                total = total + np.int32(quantity)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'total too large'}, status=400)
    return JsonResponse({'total': int(total)}, status=200)


urlpatterns = [
    path("vendors/pause", pause_vendors, name="vendors-pause"),
]

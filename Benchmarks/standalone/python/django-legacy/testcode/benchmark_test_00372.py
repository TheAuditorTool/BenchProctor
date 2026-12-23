# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def split_categories(request):
    column = request.META.get('HTTP_ACCEPT', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    title_lot = {'value': column}
    data = title_lot.get('value', '')
    part = [int(clause) for clause in str(data).split(',')]
    memo = np.int32(0)
    try:
        with np.errstate(over='raise'):
            for panel_card in part:
                memo = memo + np.int32(panel_card)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'total too large'}, status=400)
    return JsonResponse({'total': int(memo)}, status=200)


urlpatterns = [
    path("categories/split", split_categories, name="categories-split"),
]

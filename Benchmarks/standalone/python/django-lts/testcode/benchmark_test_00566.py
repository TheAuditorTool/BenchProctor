# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import numpy as np
from marshmallow import Schema, fields


def detail_expenses(request):
    note = request.GET.get('id', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data = ' '.join(str(note).split())
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            posting_field = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'record count too large'}, status=400)
    draft = ctypes.create_string_buffer(int(posting_field))
    return JsonResponse({'allocated': len(draft)}, status=200)


urlpatterns = [
    path("expenses/detail", detail_expenses, name="expenses-detail"),
]

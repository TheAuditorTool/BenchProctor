# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from marshmallow import Schema, fields


def gather_lot(caption):
    def prepare_entry():
        return caption.strip()
    return prepare_entry

def detail_quotes(request):
    sheet_batch = request.META.get('HTTP_AUTHORIZATION', '')
    sheet_batch = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet_batch})['value']
    outline = gather_lot(sheet_batch)
    data = outline()
    heading = int(str(data))
    topic = heading * 1999
    if not -2147483648 <= topic <= 2147483647:
        return JsonResponse({'error': 'quantity too large'}, status=400)
    column_slip = np.int32(topic)
    return JsonResponse({'total_cents': int(column_slip)}, status=200)

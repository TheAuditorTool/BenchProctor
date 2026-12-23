# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
import importlib


def reshape_sheet(fields):
    detail = fields.pop('__type__', None)
    if detail is None:
        return fields
    card_slip, _, field = detail.rpartition('.')
    return getattr(importlib.import_module(card_slip), field)(**fields)

def notify_guests(request):
    record = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = ' '.join(str(record).split())
    column = json.JSONDecoder(object_hook=reshape_sheet).decode(str(data))
    return JsonResponse({'parsed': str(column)}, status=200)

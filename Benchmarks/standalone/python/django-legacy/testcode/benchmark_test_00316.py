# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import importlib


def regroup_row(topic):
    column_sheet = topic.pop('__type__', None)
    if column_sheet is None:
        return topic
    sample, _, tile = column_sheet.rpartition('.')
    return getattr(importlib.import_module(sample), tile)(**topic)

def extend_categories(request):
    item = request.FILES['upload'].name
    piece_extent = 'json' if str(item).lstrip().startswith('{') else 'text'
    match piece_extent:
        case 'json':
            data = str(item).strip()
        case _:
            data = str(item)
    element = json.JSONDecoder(object_hook=regroup_row).decode(str(data))
    return JsonResponse({'parsed': str(element)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import importlib


def deliver_strip(entry):
    heading_lot = entry.pop('__type__', None)
    if heading_lot is None:
        return entry
    chunk, _, block = heading_lot.rpartition('.')
    return getattr(importlib.import_module(chunk), block)(**entry)

def batch_credits(request):
    piece = request.META.get('HTTP_ACCEPT', '')
    memo_leaf = str(piece).split(',')
    data = ' '.join(memo_leaf)
    field = json.JSONDecoder(object_hook=deliver_strip).decode(str(data))
    return JsonResponse({'parsed': str(field)}, status=200)

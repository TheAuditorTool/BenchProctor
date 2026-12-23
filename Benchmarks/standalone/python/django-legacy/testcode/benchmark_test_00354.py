# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
import importlib


def convert_block(slot):
    topic_batch = slot.pop('__type__', None)
    if topic_batch is None:
        return slot
    tile, _, memo = topic_batch.rpartition('.')
    return getattr(importlib.import_module(tile), memo)(**slot)

def archive_coupons(request):
    topic = request.POST.get('field', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    sentence_sheet = json.JSONDecoder(object_hook=convert_block).decode(str(topic))
    return JsonResponse({'parsed': str(sentence_sheet)}, status=200)

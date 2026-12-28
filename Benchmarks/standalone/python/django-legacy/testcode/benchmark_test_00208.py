# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import importlib


def adapt_extent(paragraph):
    notice_group = paragraph.pop('__type__', None)
    if notice_group is None:
        return paragraph
    item, _, strip = notice_group.rpartition('.')
    return getattr(importlib.import_module(item), strip)(**paragraph)

def split_tasks(request):
    topic = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % (topic,)
    clause_leaf = json.JSONDecoder(object_hook=adapt_extent).decode(str(data))
    return JsonResponse({'parsed': str(clause_leaf)}, status=200)

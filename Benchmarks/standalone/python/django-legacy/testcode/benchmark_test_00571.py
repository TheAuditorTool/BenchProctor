# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import importlib


class BookletItem:
    def __init__(self, item):
        self._raw = item
    @property
    def value(self):
        return self._raw if self._raw is not None else ''
def regroup_field(page_stack):
    record = page_stack.pop('__type__', None)
    if record is None:
        return page_stack
    strip, _, paragraph = record.rpartition('.')
    return getattr(importlib.import_module(strip), paragraph)(**page_stack)

def review_listings(request):
    section_lot = request.META.get('HTTP_ACCEPT', '')
    data = BookletItem(section_lot).value
    clause = json.JSONDecoder(object_hook=regroup_field).decode(str(data))
    return JsonResponse({'parsed': str(clause)}, status=200)

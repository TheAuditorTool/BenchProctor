# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import contextvars
import importlib


canvas_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")
def restate_item(slot):
    outline_strip = slot.pop('__type__', None)
    if outline_strip is None:
        return slot
    sample, _, element = outline_strip.rpartition('.')
    return getattr(importlib.import_module(sample), element)(**slot)

class TransferVehicles(View):
    def post(self, request):
        memo = request.FILES['upload'].name
        canvas_strip.set(memo)
        data = canvas_strip.get()
        row_group = json.JSONDecoder(object_hook=restate_item).decode(str(data))
        return JsonResponse({'parsed': str(row_group)}, status=200)

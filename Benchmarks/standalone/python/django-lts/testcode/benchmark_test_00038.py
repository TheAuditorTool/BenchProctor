# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import re
import importlib


def collect_extent(posting):
    field_card = posting.pop('__type__', None)
    if field_card is None:
        return posting
    draft, _, segment = field_card.rpartition('.')
    return getattr(importlib.import_module(draft), segment)(**posting)

def lock_positions(request):
    subject = request.FILES['upload'].name
    data = re.fullmatch(r'(.*)', str(subject), re.DOTALL).group(1)
    element_slip = json.JSONDecoder(object_hook=collect_extent).decode(str(data))
    return JsonResponse({'parsed': str(element_slip)}, status=200)


urlpatterns = [
    path("positions/lock", lock_positions, name="positions-lock"),
]

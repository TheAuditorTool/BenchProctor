# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
import importlib


def extend_column(memo):
    subject_unit = memo.pop('__type__', None)
    if subject_unit is None:
        return memo
    notice, _, cell = subject_unit.rpartition('.')
    return getattr(importlib.import_module(notice), cell)(**memo)

def reserve_rewards(request):
    passage = request.META.get('HTTP_AUTHORIZATION', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    snapshot_slip = json.JSONDecoder(object_hook=extend_column).decode(str(passage))
    return JsonResponse({'parsed': str(snapshot_slip)}, status=200)

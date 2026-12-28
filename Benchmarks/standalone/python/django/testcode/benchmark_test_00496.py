# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema
import importlib


def recast_record(memo):
    segment_slip = memo.pop('__type__', None)
    if segment_slip is None:
        return memo
    extent, _, cell = segment_slip.rpartition('.')
    return getattr(importlib.import_module(extent), cell)(**memo)

def resume_allocations(request):
    excerpt = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    passage_field = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_field)
    excerpt = passage_field['value']
    pending = list(str(excerpt).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    notice = json.JSONDecoder(object_hook=recast_record).decode(str(data))
    return JsonResponse({'parsed': str(notice)}, status=200)


urlpatterns = [
    path("allocations/resume", resume_allocations, name="allocations-resume"),
]

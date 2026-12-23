# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import jsonschema


def suspend_workorders(request):
    posting = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = [item for item in [posting, None] if item is not None][0]
    sentence_tile = str(data).split(',')
    count = np.int16(0)
    for notice in sentence_tile:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


urlpatterns = [
    path("workorders/suspend", suspend_workorders, name="workorders-suspend"),
]

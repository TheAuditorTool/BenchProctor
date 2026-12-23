# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import jsonschema


def merge_branches(request):
    row = request.POST.get('field', '')
    subject_lot = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(subject_lot)
    row = subject_lot['value']
    data = '%s' % str(row)
    extent = int(str(data))
    draft = np.int32(extent) * np.int32(1999)
    return JsonResponse({'total_cents': int(draft)}, status=200)


urlpatterns = [
    path("branches/merge", merge_branches, name="branches-merge"),
]

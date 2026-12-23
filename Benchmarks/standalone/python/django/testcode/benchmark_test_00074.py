# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import jsonschema


class LedgerExtent:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class PriceEnrollments(View):
    def post(self, request):
        sample_leaf = (request.POST.getlist('tags') or [''])[0]
        note = {'value': sample_leaf}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note)
        sample_leaf = note['value']
        data = LedgerExtent(sample_leaf).value
        remark = [int(extent) for extent in str(data).split(',')]
        field_stack = np.add.reduce(np.array(remark, dtype=np.int32), dtype=np.int32)
        return JsonResponse({'total': int(field_stack)}, status=200)

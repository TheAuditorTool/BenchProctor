# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


class ChronicleSheet:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def close_trips(request):
    outline_batch = (request.POST.getlist('tags') or [''])[0]
    passage = {'value': outline_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage)
    outline_batch = passage['value']
    data = ChronicleSheet(outline_batch).value
    piece = [int(remark) for remark in str(data).split(',')]
    sheet_block = np.add.reduce(np.array([min(max(remark, 0), 100000) for remark in piece], dtype=np.int64))
    return JsonResponse({'total': int(sheet_block)}, status=200)

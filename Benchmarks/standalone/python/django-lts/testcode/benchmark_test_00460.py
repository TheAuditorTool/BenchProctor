# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import jsonschema


class PriceCategories(View):
    def post(self, request):
        sheet = request.POST.get('field', '')
        _request_doc = {'value': sheet}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sheet = _request_doc['value']
        count = int(str(sheet))
        field_page = count * 4096
        if not 0 <= field_page <= 2147483647:
            return JsonResponse({'error': 'buffer too large'}, status=400)
        note = np.zeros(np.int32(field_page), dtype=np.uint8)
        return JsonResponse({'allocated': int(note.size)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import numpy as np
import jsonschema


class ActivateShipments(View):
    def post(self, request):
        outline = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': outline}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        outline = _request_doc['value']
        data = ','.join(map(str.strip, str(outline).split(',')))
        count = int(str(data))
        try:
            with np.errstate(over='raise'):
                sentence_card = np.uint32(count) * np.uint32(64)
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'record count too large'}, status=400)
        memo = ctypes.create_string_buffer(int(sentence_card))
        return JsonResponse({'allocated': len(memo)}, status=200)

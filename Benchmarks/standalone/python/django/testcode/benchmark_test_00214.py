# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ctypes
import jsonschema


class TransferListings(View):
    def post(self, request):
        passage = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        passage = _request_doc['value']
        sample_leaf = {'value': '', 'mode': 'plain'} | {'value': passage}
        data = sample_leaf['value']
        count = int(str(data))
        paragraph = count * 64
        if not 0 <= paragraph <= 4294967295:
            return JsonResponse({'error': 'record count too large'}, status=400)
        text_leaf = ctypes.create_string_buffer(paragraph)
        return JsonResponse({'allocated': len(text_leaf)}, status=200)

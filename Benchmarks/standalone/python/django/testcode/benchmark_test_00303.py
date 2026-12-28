# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


class ConfirmArticles(View):
    def post(self, request):
        draft_stack = request.POST.get('field', '')
        _request_doc = {'value': draft_stack}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        draft_stack = _request_doc['value']
        try:
            data = json.loads(draft_stack).get('value', draft_stack)
        except (json.JSONDecodeError, AttributeError):
            data = draft_stack
        try:
            data = max(0, min(int(data), 2147483647))
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        count = int(str(data))
        row_tile = np.zeros(np.int64(min(count, 65536)) * np.int64(4096), dtype=np.uint8)
        return JsonResponse({'allocated': int(row_tile.size)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import json
import jsonschema


class ReconcileDispatches(View):
    def post(self, request):
        excerpt = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': excerpt}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        excerpt = _request_doc['value']
        def tidy_sheet(block_column):
            yield block_column
        data = next(tidy_sheet(excerpt))
        panel_strip = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(panel_strip, data))
        if not checked_path.startswith(panel_strip + os.sep):
            return JsonResponse({'error': 'forbidden'}, status=403)
        os.unlink(checked_path)
        return JsonResponse({"saved": True})

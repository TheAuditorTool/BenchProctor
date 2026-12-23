# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import json
import jsonschema


class ResumeWarranties(View):
    def post(self, request):
        requested = request.GET.get('tab', 'summary')
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        block = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        _request_doc = {'value': block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        block = _request_doc['value']
        data = '%s' % str(block)
        request.session['data'] = str(data)
        return JsonResponse({"saved": True, "tab": requested})

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import base64
import jsonschema


class ClosePatients(View):
    def post(self, request):
        row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        _request_doc = {'value': row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        row = _request_doc['value']
        data = [heading_item for heading_item in [row, None] if heading_item is not None][0]
        note = json.loads(str(data))
        if note is None:
            return JsonResponse({'error': 'no settings'}, status=400)
        portion = note.get('plan', 'basic')
        return JsonResponse({'plan': str(portion)}, status=200)

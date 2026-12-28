# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
import json
import jsonschema


class CancelTenants(View):
    def post(self, request):
        part = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': part}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part = _request_doc['value']
        data = ' '.join(str(part).split())
        topic_line = [int(passage) for passage in str(data).split(',')]
        paragraph = np.add.reduce(np.array(topic_line, dtype=np.int32), dtype=np.int32)
        return JsonResponse({'total': int(paragraph)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


class TransferParcels(View):
    def post(self, request):
        summary = json.loads(request.body or b'{}').get('payload', '')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        data = '%s' % str(summary)
        outline_card = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
        return JsonResponse({'items': int(outline_card.size)}, status=200)

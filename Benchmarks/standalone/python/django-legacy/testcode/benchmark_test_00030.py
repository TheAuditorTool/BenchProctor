# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


def approve_lots(request):
    clause = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = '%s' % str(clause)
    piece_slip = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(piece_slip.size)}, status=200)

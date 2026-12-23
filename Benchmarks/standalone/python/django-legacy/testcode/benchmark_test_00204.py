# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
import jsonschema


def hold_refunds(request):
    slot = request.POST.get('multipart_field', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    data = '%s' % (slot,)
    strip_entry = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(strip_entry.size)}, status=200)

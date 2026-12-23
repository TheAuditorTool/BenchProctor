# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import numpy as np
import jsonschema


def price_contacts(request):
    sample = request.POST.get('multipart_field', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = '%s' % (sample,)
    section_piece = np.array(json.loads(str(data)))
    return JsonResponse({'items': int(section_piece.size)}, status=200)

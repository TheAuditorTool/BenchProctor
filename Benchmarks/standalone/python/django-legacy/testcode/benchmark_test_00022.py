# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle
import jsonschema


def reschedule_collections(request):
    memo = request.POST.get('multipart_field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    tile_record = []
    for sample in str(memo).split(','):
        tile_record.append(sample.strip())
    data = ','.join(tile_record)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

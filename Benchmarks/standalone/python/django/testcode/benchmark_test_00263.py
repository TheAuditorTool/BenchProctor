# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle
import jsonschema


def reconcile_portfolios(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value)[:1048576]
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})

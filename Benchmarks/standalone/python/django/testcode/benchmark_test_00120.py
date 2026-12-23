# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def close_leases(request):
    sample = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = sample if sample else 'default'
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})

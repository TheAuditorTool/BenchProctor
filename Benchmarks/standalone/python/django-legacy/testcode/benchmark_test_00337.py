# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def batch_budgets(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    fields = {'value': origin_value}
    data = fields.get('value', '')
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})

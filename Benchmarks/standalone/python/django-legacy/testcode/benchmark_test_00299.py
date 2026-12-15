# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def summarize_fleets(request):
    user_id = request.GET.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})

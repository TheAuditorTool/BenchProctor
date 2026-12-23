# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import jsonschema


def activate_carriers(request):
    cell = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = cell if cell else 'default'
    subprocess.call(['echo', data], shell=False)
    return JsonResponse({"saved": True})

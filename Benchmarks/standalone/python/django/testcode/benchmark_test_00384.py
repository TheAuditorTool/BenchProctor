# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def close_allocations(request):
    section = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = str(section).replace('\x00', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def schedule_registrations(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    match {'value': cookie_value}:
        case {'value': data}:
            pass
    eval(str(data))
    return JsonResponse({"saved": True})

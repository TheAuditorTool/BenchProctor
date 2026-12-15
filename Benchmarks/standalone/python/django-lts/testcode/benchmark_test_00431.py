# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reopen_workorders(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = ' '.join(str(cookie_value).split())
    eval(str(data))
    return JsonResponse({"saved": True})

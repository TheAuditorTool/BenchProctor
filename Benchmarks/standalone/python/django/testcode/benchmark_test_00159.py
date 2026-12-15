# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import jsonschema


def tally_terms(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    data = '{}'.format(cookie_value)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})

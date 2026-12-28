# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import contextvars


series_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def rate_vendors(request):
    clause = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    series_line.set(clause)
    data = series_line.get()
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})

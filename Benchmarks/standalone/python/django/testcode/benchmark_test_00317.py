# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def pin_claims(request):
    upload_name = request.FILES['upload'].name
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    _request_value.set(upload_name)
    data = _request_value.get()
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})

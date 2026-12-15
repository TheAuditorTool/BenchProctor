# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reconcile_leads(request, path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = RequestPayload(path_value).value
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})

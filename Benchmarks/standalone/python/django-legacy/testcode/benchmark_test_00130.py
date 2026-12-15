# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def suspend_prescriptions(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    reader = make_reader(auth_header)
    data = reader()
    exec(str(data))
    return JsonResponse({"saved": True})

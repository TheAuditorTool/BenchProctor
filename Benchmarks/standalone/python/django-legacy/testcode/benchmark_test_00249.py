# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def extend_warranties(request):
    host_value = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = '%s' % str(host_value)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})

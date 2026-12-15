# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import jsonschema


def update_estimates(request, path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(path_value))
    data = buffer.getvalue()
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})

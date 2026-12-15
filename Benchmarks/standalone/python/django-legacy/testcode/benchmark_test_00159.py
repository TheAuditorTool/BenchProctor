# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def reconcile_milestones(request, path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(path_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True})

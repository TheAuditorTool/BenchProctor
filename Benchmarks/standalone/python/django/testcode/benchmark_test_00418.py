# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def plan_departments(request):
    upload_name = request.FILES['upload'].name
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = upload_name if upload_name else 'default'
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})

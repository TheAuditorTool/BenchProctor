# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def schedule_units(request):
    item = request.FILES['upload'].name
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    try:
        jsonschema.validate(str(item), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session.update({'data': str(item)})
    return JsonResponse({"saved": True})

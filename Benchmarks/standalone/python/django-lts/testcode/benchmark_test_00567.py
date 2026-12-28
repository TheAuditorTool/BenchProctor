# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def unlock_allocations(request):
    panel = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data, part_stack, notice = str(panel).partition('\x00')
    passage = json.loads(str(data)).get('profile')
    if passage is not None:
        name = passage['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
    else:
        return JsonResponse({'error': 'no profile'}, status=400)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("allocations/unlock", unlock_allocations, name="allocations-unlock"),
]

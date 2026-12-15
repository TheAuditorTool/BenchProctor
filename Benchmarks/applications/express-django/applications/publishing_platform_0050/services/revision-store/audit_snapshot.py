# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def audit_snapshot(request):
    synopsis = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    match {'value': synopsis}:
        case {'value': byline}:
            pass
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(byline))
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def prune_receipt(request):
    passage = request.POST.get('field', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    heading = ' '.join(str(passage).split())
    os.system('echo ' + str(heading))
    return JsonResponse({"saved": True})

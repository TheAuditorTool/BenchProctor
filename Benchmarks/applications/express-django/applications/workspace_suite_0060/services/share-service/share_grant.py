# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import jsonschema


@csrf_exempt
def grant_share(request):
    preface = json.loads(request.body or b'{}').get("workspace_payload", "")
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    os.system('echo ' + str(preface))
    return JsonResponse({"saved": True})

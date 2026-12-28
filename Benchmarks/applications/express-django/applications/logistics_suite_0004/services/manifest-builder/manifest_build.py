# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import jsonschema


@csrf_exempt
def build_manifest(request):
    heading = json.loads(request.body or b'{}').get("shipping_payload", "")
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', heading)
    return JsonResponse({"saved": True})

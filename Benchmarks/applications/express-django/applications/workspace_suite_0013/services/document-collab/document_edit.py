# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
import jsonschema


@csrf_exempt
def edit_document(request):
    note = json.loads(request.body or b'{}').get("workspace_payload", "")
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    requests.get(str(note), allow_redirects=False)
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import jsonschema


@csrf_exempt
def send_survey(request):
    subtitle = json.loads(request.body or b'{}').get("support_payload", "")
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    os.unlink('/var/app/data/' + str(subtitle))
    return JsonResponse({"saved": True})

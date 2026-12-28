# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def append_audit(request):
    headline = json.loads(request.body or b'{}').get("platform_payload", "")
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    requests.get(str(headline), allow_redirects=False)
    return JsonResponse({"saved": True})

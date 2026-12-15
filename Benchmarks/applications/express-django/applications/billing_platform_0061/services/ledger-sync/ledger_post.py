# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


@csrf_exempt
def post_ledger_entry(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    dunning = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': dunning})['value']
    requests.head(str(dunning), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})

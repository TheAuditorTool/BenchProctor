# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def capture_payment(request):
    arrears = json.loads(request.body or b'{}').get("billing_payload", "")
    arrears = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': arrears})['value']
    os.unlink('/var/app/data/' + str(arrears))
    return JsonResponse({"saved": True})

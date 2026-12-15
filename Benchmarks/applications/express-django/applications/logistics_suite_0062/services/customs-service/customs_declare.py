# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


@csrf_exempt
def declare_customs(request):
    heading = json.loads(request.body or b'{}').get("shipping_payload", "")
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    shutil.copy('/var/app/data/' + str(heading), '/var/app/exports/')
    return JsonResponse({"saved": True})

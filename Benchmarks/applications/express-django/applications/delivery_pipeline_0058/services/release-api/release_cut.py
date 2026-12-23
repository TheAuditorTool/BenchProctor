# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from marshmallow import Schema, fields


@csrf_exempt
def cut_release(request):
    subject = json.loads(request.body or b'{}').get("delivery_payload", "")
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    yaml.load(subject, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})

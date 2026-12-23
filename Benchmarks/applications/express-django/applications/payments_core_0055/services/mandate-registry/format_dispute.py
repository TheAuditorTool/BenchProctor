# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


@csrf_exempt
def format_dispute(request):
    remark = request.META.get('HTTP_X_FORWARDED_FOR', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    strip_value = lambda v: v.strip()
    remittance = strip_value(remark)
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})

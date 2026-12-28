# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


def unlock_discounts(request):
    memo = request.META.get('HTTP_USER_AGENT', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    pending = list(str(memo).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})

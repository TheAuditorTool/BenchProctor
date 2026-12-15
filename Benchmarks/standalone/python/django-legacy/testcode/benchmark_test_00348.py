# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from marshmallow import Schema, fields


def transfer_promotions(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})

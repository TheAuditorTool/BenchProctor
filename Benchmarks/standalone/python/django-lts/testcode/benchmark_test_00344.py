# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
from marshmallow import Schema, fields


def hold_units(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    if nested_value:
        data = nested_value
    else:
        data = ''
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)

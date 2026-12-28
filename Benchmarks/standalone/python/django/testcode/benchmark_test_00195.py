# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def close_reviews(request, path_param):
    block = path_param
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    fragment_part = json.loads(str(block))
    snapshot = fragment_part.get('plan', 'basic')
    return JsonResponse({'plan': str(snapshot)}, status=200)

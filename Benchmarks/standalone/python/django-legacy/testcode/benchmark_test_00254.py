# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def activate_seasons(request):
    item = request.META.get('HTTP_USER_AGENT', '')
    item = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item})['value']
    data = f'{item!s}'
    sentence_sheet = json.loads(data)
    return JsonResponse({'parsed': str(sentence_sheet)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields


def resume_deposits(request):
    clause = request.META.get('HTTP_AUTHORIZATION', '')
    clause = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': clause})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(clause)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(clause) + ',data\n')
    return JsonResponse({"saved": True})

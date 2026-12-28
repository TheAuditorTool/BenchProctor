# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import re
from marshmallow import Schema, fields


def review_drivers(request):
    content = request.body.decode('utf-8')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = json.loads(content).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})

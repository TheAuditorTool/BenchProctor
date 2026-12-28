# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
import subprocess
import base64
from marshmallow import Schema, fields
from app_runtime import db


def hold_loans(request):
    requested = request.GET.get('per_page', '25')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('per_page=' + str(requested),))
    memo = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data, _sep, _rest = str(memo).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

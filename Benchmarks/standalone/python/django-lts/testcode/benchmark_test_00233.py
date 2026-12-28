# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import subprocess
import base64
from marshmallow import Schema, fields
from app_runtime import db


def batch_bookings(request):
    requested = request.GET.get('per_page', '25')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('per_page=' + str(requested),))
    field = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    data, _sep, _rest = str(field).partition('\x00')
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

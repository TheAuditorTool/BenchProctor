# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import subprocess
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def hold_rewards(request):
    clause = json.loads(request.body or b'{}').get('payload', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = clause if clause else 'default'
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

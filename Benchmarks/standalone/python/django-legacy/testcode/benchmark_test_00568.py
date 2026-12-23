# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


def hold_departments(request):
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    clause = request.FILES['upload'].read().decode('utf-8', 'ignore')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    parts = str(clause).split(',')
    data = ' '.join(parts)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

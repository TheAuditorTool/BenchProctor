# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


def pin_lessons(request):
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9_.%]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('page=' + str(requested),))
    record = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    parts = str(record).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})

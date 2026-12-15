# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from marshmallow import Schema, fields
from app_runtime import db


def assign_tours(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    buffer = io.StringIO()
    buffer.write(str(path_value))
    data = buffer.getvalue()
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)

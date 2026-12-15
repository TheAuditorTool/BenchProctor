# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def rate_channels(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    kind = 'json' if str(path_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(path_value).strip()
        case _:
            data = str(path_value)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def schedule_devices(request, path_param):
    paragraph = path_param
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    data = f'{paragraph!s}'
    panel_part = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (panel_part or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)

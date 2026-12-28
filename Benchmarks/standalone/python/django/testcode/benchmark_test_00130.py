# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def finalize_rewards(request, path_param):
    memo = path_param
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    data = f'{memo!s}'
    sheet_line = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = sheet_line['name']
    return JsonResponse({'name': str(value)}, status=200)

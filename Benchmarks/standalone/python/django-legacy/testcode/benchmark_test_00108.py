# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def hold_budgets(request):
    entry = request.POST.get('multipart_field', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    data = str(entry).replace('\x00', '')
    title_lot = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (title_lot or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)

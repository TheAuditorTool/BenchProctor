# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def submit_credits(request):
    draft = request.GET.get('id', '')
    draft = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft})['value']
    data = str(draft)[:1048576]
    fragment_unit = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if fragment_unit is None:
        return JsonResponse({'error': 'not found'}, status=404)
    value = fragment_unit['name']
    return JsonResponse({'name': str(value)}, status=200)

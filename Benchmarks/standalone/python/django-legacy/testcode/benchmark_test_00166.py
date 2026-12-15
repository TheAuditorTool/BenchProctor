# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def estimate_jobs(request):
    field_value = request.POST.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': field_value}
    data = options['value']
    owned_records = request.session.get('owned_records') or []
    position = str(data).strip()
    if not position.isdigit() or int(position) >= len(owned_records):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = str(owned_records[int(position)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(processed),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)

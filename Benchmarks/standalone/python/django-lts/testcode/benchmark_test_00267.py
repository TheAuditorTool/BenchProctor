# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from marshmallow import Schema, fields
from app_runtime import db


def finalize_estimates(request):
    host_value = request.META.get('HTTP_HOST', '')
    host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
    try:
        data = json.loads(host_value).get('value', host_value)
    except (json.JSONDecodeError, AttributeError):
        data = host_value
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(record) if record else None}, status=200)

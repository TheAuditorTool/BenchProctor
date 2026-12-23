# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def submit_claims(request):
    portion = request.META.get('HTTP_USER_AGENT', '')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    data = portion if portion else 'default'
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(data, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})

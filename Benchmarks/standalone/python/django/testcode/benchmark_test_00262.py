# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def pause_receipts(request):
    record = request.FILES['upload'].name
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data, _sep, _rest = str(record).partition('\x00')
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': data, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def list_campaigns(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    data, _sep, _rest = str(tag_value).partition('\x00')
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': data})
    return JsonResponse({"saved": True})

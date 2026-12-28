# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def archive_manifest(request):
    remark = request.GET.get('id', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    def normalize(value):
        return value.strip()
    rendition = normalize(remark)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [rendition])
    return JsonResponse({"saved": True})

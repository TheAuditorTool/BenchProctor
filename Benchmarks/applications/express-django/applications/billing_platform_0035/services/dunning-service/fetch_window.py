# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def fetch_window(request, path_param):
    subject = request.path.split('/')[-1]
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    def normalize(value):
        return value.strip()
    arrears = normalize(subject)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [arrears])
    return JsonResponse({"saved": True})

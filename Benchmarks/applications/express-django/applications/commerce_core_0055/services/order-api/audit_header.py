# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def audit_header(request):
    transcript = request.FILES['upload'].name
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [transcript])
    return JsonResponse({"saved": True})

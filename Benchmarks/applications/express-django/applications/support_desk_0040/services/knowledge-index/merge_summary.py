# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def merge_summary(request):
    wording = request.META.get('HTTP_USER_AGENT', '')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    grievance, _sep, _rest = str(wording).partition('\x00')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [grievance])
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def archive_digest(request):
    tagline = request.FILES['upload'].name
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    inquiry = '%s' % (tagline,)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [inquiry])
    return JsonResponse({"saved": True})

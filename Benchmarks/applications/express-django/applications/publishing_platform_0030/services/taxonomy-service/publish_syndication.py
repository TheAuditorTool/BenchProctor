# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def publish_syndication(request, path_param):
    transcript = request.path.split('/')[-1]
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    byline, _sep, _rest = str(transcript).partition('\x00')
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(byline) + "'")
    return JsonResponse({"saved": True})

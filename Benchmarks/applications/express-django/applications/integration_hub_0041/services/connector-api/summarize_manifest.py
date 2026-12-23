# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from django.db import connection


@csrf_exempt
def summarize_manifest(request):
    synopsis = (request.POST.getlist('tags') or [''])[0]
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [handshake])
    return JsonResponse({"saved": True})

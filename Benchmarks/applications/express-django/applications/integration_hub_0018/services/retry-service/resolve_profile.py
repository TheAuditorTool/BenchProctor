# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def resolve_profile(request):
    note = (request.POST.getlist('tags') or [''])[0]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    db_conn.execute('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')
    return JsonResponse({"saved": True})

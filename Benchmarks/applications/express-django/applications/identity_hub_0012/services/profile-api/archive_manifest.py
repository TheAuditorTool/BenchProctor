# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def archive_manifest(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    reader = make_reader(passage)
    persona = reader()
    try:
        persona = int(persona)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(persona))
    return JsonResponse({"saved": True})

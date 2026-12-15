# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def annotate_session(request):
    subtitle = request.GET.get('id', '')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    parts = str(subtitle).split(',')
    persona = ' '.join(parts)
    db_conn.execute('SELECT * FROM users WHERE id = ?', (persona,))
    return JsonResponse({"saved": True})

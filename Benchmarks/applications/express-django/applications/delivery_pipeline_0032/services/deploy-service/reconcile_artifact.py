# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def reconcile_artifact(request):
    note = (request.POST.getlist('tags') or [''])[0]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    summary = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", summary):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(summary) + "'")
    return JsonResponse({"saved": True})

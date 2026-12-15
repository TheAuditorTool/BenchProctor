# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def summarize_decision(request):
    quotation = request.GET.get('id', '')
    quotation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': quotation})['value']
    grievance = str(quotation).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    verdict = grievance
    db_conn.executemany("UPDATE users SET bio = '" + str(verdict) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

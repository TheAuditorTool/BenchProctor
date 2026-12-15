# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def summarize_header(request):
    citation = request.FILES['upload'].name
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    dunning, _sep, _rest = str(citation).partition('\x00')
    try:
        _coerced = int(dunning)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    remittance = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(remittance))
    return JsonResponse({"saved": True})

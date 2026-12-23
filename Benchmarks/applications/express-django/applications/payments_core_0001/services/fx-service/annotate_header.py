# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def annotate_header(request):
    phrase = (request.POST.getlist('tags') or [''])[0]
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    remittance = str(phrase).replace('\x00', '')
    try:
        remittance = int(remittance)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(remittance))
    return JsonResponse({"saved": True})

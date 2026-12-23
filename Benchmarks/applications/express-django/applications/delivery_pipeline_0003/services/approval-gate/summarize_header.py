# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def summarize_header(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    if caption:
        headline = caption
    else:
        headline = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(headline) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})

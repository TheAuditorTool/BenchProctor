# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def schedule_surveys(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = ua_value if ua_value else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    db_conn.executemany('UPDATE users SET ' + str(processed) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("surveys/schedule", schedule_surveys, name="surveys-schedule"),
]

# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db_conn


def activate_surveys(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})

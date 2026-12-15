# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db_conn


def list_fulfillments(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data = basic_user if basic_user else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})

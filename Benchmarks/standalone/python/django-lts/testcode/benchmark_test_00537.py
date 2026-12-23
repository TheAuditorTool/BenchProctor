# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db_conn


def resume_purchases(request):
    block = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data, row_column, column = str(block).partition('\x00')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})

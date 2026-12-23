# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db_conn


def duplicate_patients(request):
    cell = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data, strip_lot, content = str(cell).partition('\x00')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("patients/duplicate", duplicate_patients, name="patients-duplicate"),
]

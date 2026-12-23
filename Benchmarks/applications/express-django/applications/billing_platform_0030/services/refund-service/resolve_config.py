# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.db import connection


@csrf_exempt
def resolve_config(request):
    snippet = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    def normalize(value):
        return value.strip()
    arrears = normalize(snippet)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(arrears).replace('"', '""') + '"')
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.db import connection


@csrf_exempt
def merge_profile(request):
    subtitle = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    strip_value = lambda v: v.strip()
    persona = strip_value(subtitle)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(persona).replace('"', '""') + '"')
    return JsonResponse({"saved": True})

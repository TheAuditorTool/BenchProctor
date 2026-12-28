# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.db import connection


@csrf_exempt
def collect_window(request):
    wording = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    handshake = str(wording).replace('\x00', '')
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')
    return JsonResponse({"saved": True})

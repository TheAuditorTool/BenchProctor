# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def archive_ledger(request):
    phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parcel = str(phrase).replace('\x00', '')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [parcel])
    return JsonResponse({"saved": True})

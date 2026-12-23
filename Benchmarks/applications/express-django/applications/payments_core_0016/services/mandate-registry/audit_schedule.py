# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def audit_schedule(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    remittance = str(passage).replace('\x00', '')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [remittance])
    return JsonResponse({"saved": True})

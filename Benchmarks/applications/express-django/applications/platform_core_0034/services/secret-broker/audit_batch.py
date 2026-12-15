# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def audit_batch(request):
    subtitle = request.META.get('HTTP_AUTHORIZATION', '')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [subtitle])
    return JsonResponse({"saved": True})

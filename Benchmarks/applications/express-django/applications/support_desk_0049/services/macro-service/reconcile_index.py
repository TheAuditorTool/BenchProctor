# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def reconcile_index(request):
    passage = request.META.get('HTTP_ACCEPT', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    def normalize(value):
        return value.strip()
    inquiry = normalize(passage)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [inquiry])
    return JsonResponse({"saved": True})

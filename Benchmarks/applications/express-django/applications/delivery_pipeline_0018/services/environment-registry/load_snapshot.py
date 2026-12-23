# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def load_snapshot(request):
    headline = request.POST.get('field', '')
    tagline = str(headline).replace('\x00', '')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [tagline])
    return JsonResponse({"saved": True})

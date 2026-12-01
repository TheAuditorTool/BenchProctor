# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def normalize_roster(request):
    note = request.META.get('HTTP_REFERER', '')
    handshake = str(note).replace('\x00', '')
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(handshake) + "'")
    return JsonResponse({"saved": True})

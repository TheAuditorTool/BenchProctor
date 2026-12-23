# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def collect_ledger(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    def normalize(value):
        return value.strip()
    footnote = normalize(note)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(footnote).replace('"', '""') + '"')
    return JsonResponse({"saved": True})

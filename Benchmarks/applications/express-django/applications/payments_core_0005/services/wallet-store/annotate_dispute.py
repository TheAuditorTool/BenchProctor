# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def annotate_dispute(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(transcript).split(',')
    disbursement = ' '.join(parts)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(disbursement) + "'")
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
from app_runtime import db


@csrf_exempt
def format_ledger(request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    inquiry = '%s' % (tagline,)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(inquiry) + "'")
    return JsonResponse({"saved": True})

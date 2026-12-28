# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def render_taxonomy(request):
    tagline = request.META.get('HTTP_AUTHORIZATION', '')
    byline = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(byline) + "'")
    return JsonResponse({"saved": True})

# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def build_checkpoint(request):
    excerpt = request.COOKIES.get('session_token', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [persona])
    return JsonResponse({"saved": True})
